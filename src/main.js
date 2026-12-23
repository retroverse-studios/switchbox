// The gateway: one switch, three things to do. This file joins the room, the radio, the television and the console.
import { canvas } from './paint.js';
import { makeRoom } from './room.js';
import * as tv from './tv.js';
import { makeLights } from './lights.js';
import * as radio from './radio.js';
import * as play from './play.js';
const $ = (id) => document.getElementById(id), make = (tag, text = '', more = {}, ...kids) => { const e = Object.assign(document.createElement(tag), { textContent: text }, more); if (kids.length) e.append(...kids); return e; };
const safe = (u) => (/^https:\/\//.test(u ?? '') ? u : null), link = (text, href) => make('a', text, { href, target: '_blank', rel: 'noopener' }), button = (text, onclick, main) => make('button', text, { type: 'button', onclick, className: main ? 'main' : '' }), clock = (ms) => new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const [glass, g] = canvas(640, 480), [dial, d] = canvas(512, 192), stage = $('stage'); let room;
try { room = makeRoom(stage, glass, dial, tv.CHANNELS); } catch (e) { console.warn(e); document.body.classList.add('plain'); $('flat').hidden = false; }
if (room) open();

function open() {
  let on = 'tv', loud = false, volume = 0.7, audio = null, out = null, carts = [], held = null, inserted = null, starting = false, trouble = '', tag = 0, shelf = false, powered = true, panel = null, wasView = 'couch';
  const sw = { color: true, left: false, right: false };

  // ---- Sound. A browser allows it only after a click or a key.
  function wake() { if (!audio) { audio = new AudioContext(); out = { tv: audio.createGain(), radio: audio.createGain() }; const soft = audio.createBiquadFilter(); soft.frequency.value = 5000; out.tv.connect(soft).connect(audio.destination); out.radio.connect(audio.destination); mix(); } audio.resume(); }
  function mix() { room.state.volume = volume; if (out) { out.tv.gain.value = loud ? volume * 0.6 : 0; out.radio.gain.value = volume; } play.volume(volume * 0.7); }
  // The test card's tone: a square wave at the pitch the console makes, 3579545 / 114 / 32
  let tone = null; function hum(want) { if (want && !tone) { wake(); const o = audio.createOscillator(), g = audio.createGain(); o.type = 'square'; o.frequency.value = 3579545 / 114 / 32; g.gain.value = 0.08; o.connect(g).connect(out.radio); o.start(); tone = o; } else if (!want && tone) { tone.stop(); tone = null; } }
  setInterval(() => { if (tone && !(on === 'tv' && tv.isCard() && powered)) { hum(false); draw(); } if (on === 'tv' && loud && powered && !tv.isCard()) tv.listen(audio, out?.tv); else tv.hush(); tv.original(on === 'tv' && powered, loud ? volume * 0.6 : 0); }, 200);

  // ---- The bar: what is on, and what you can do about it
  function say(title, about, things) {
    if ($('title').textContent !== title) $('title').textContent = title; if ($('about').textContent !== about) $('about').textContent = about;
    const key = things.map((t) => t.textContent + (t.href ?? '')).join('|'); if ($('do').dataset.key === key) return; const i = [...$('do').children].indexOf(document.activeElement); $('do').dataset.key = key; $('do').replaceChildren(...things); if (i >= 0) $('do').children[Math.min(i, things.length - 1)]?.focus();
  }
  const near = () => (['tv', 'radio', 'console'].includes(room.view) ? button('Sit back', () => go('couch')) : button('Move closer', () => go(on === 'radio' ? 'radio' : 'tv')));
  const cartFor = (n) => { const flat = (u) => (u ?? '').replace(/[?#].*$/, '').replace(/\/$/, ''); return carts.find((c) => c.name === n?.game) ?? carts.find((c) => c.page && flat(c.page) === flat(n?.link)); };
  function draw() {
    if (panel === 'info' && subject() !== shownInfo) fill();
    document.body.dataset.on = on; document.body.dataset.view = room.view; $('finder').hidden = !shelf || !!held; $('now').hidden = $('do').hidden = shelf && !held; $('switches').hidden = !(on === 'games' && inserted && !shelf); $('volume').hidden = shelf; $('channels').hidden = on !== 'tv' || shelf || !!held; for (const b of $('channels').children) b.setAttribute('aria-pressed', +b.dataset.n === room.state.channel); $('pad').hidden = !(on === 'games' && inserted && !shelf && powered && !panel && matchMedia('(pointer: coarse)').matches);
    if (held) return say(held.name, held.line, [button('Plug it in', () => plug(held), true), button(held.manual ? 'Read the manual' : 'Controls', () => toggle(held.manual ? 'manual' : 'controls')), ...(held.page ? [link('The game’s page', held.page)] : []), button('Put it back', putBack)]);
    if (shelf) return;
    if (on === 'radio') {
      const n = radio.news?.now, c = cartFor(n), talk = radio.playing() || radio.tuning();
      return say(n?.title ?? 'Switchbox Radio', n ? [`${radio.news.show}.`, n.about].filter(Boolean).join(' ') : 'The station is not answering just now.', [button(talk ? 'Radio off' : 'Radio on', () => { if (talk) radio.stop(); else { wake(); radio.start(audio, out.radio); } draw(); }, !talk), ...(n ? [button('About this song', () => toggle('info'))] : []), button('What’s on', () => toggle('radio')), button('Full screen', fill1), ...(c ? [button(`Play ${c.name}`, () => take(c.id))] : []), near()]);
    }
    if (on === 'tv' && powered && tv.isCard()) return say('Test card', 'Channel 9. Colour bars, greys and a circle, drawn by an Atari 2600.', [button(tone ? 'Tone off' : 'Tone on', () => { hum(!tone); draw(); }), button('About this card', () => toggle('info')), button('TV guide', () => toggle('tv')), button('Picture', () => toggle('picture')), button('Full screen', fill1), near()]);
    if (on === 'tv') {
      const o = powered && tv.on(); if (!o) return say(powered ? 'Switchbox TV' : 'The television is off', trouble || (powered ? 'Warming up…' : ''), powered ? [] : [button('Turn it on', () => power(true), true)]);
      const left = Math.ceil(o.left); return say(tv.full(o.film), `Channel ${film().n}, ${film().name}. ${o.show}. Next: ${o.next.title}, in ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`, [button(loud ? 'Sound off' : 'Sound on', () => { wake(); loud = !loud; mix(); draw(); }, !loud), ...(o.film.guide ? [] : [button('About this film', () => toggle('info'))]), button('TV guide', () => toggle('tv')), button('Picture', () => toggle('picture')), button('Full screen', fill1), ...(safe(o.film.page) ? [link('Watch the original', o.film.page)] : []), near()]);
    }
    if (!inserted) return say('No cartridge', trouble || 'Take one off the shelf.', [button('Find a cartridge', () => browse(), true)]);
    say(inserted.name, trouble || (!powered ? 'The console is off.' : starting ? 'Loading…' : matchMedia('(pointer: coarse)').matches ? inserted.line : 'Arrow keys move, Space fires. ' + inserted.line), [button('Another cartridge', () => browse(), !!trouble), ...(inserted.manual ? [button('Manual', () => toggle('manual'))] : []), button('Controls', () => toggle('controls')), button('Picture', () => toggle('picture')), button('Full screen', fill1), ...(room.view === 'console' ? [] : [button('See the console', () => go('console'))]), near(), button('Take it out', eject), ...(inserted.page ? [link('The game’s page', inserted.page)] : [])]);
  }

  // ---- Full screen: the glass fills the window. Where the browser cannot fill the display, as on some phones, it fills the page.
  let full = false, native = false, idle = 0; function look(v) { if (full && v !== 'full') { full = false; document.body.classList.remove('full', 'lit'); if (room.state.rest) { room.state.rest = false; lights?.stop(); } if (document.fullscreenElement) document.exitFullscreen(); native = false; } room.look(v); }
  // The radio has no picture, so its full screen is patterns made from the sound
  let lights = null, sleeve = 0, pattern = ''; const home = () => go(on === 'radio' ? 'radio' : 'tv');
  function caption() { if (!full || on !== 'radio') return; const n = radio.news?.now; $('song').textContent = n?.title ?? 'Switchbox Radio'; $('song-from').textContent = [n?.game, pattern].filter(Boolean).join('  ·  '); $('sleeve').classList.add('up'); clearTimeout(sleeve); sleeve = setTimeout(() => $('sleeve').classList.remove('up'), 6000); }
  function dream() { if (!radio.playing() && !radio.tuning()) { wake(); radio.start(audio, out.radio); } try { lights ??= makeLights($('lights'), radio.ear); } catch (e) { console.warn('patterns', e); } if (!lights) return false; room.state.rest = true; document.body.classList.add('lit'); lights.start((name) => { pattern = name; caption(); }); return true; }
  $('lights').addEventListener('click', () => lights?.next(1)); $('next').onclick = () => lights?.next(1);
  async function fill1() { shut(); full = true; if (on !== 'radio') look('full'); else if (!dream()) { full = false; return; } document.body.classList.add('full'); awake(); draw(); stage.focus({ preventScroll: true }); try { await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); native = true; if (!full) document.exitFullscreen(); } catch { native = false; } }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && native && full) home(); });
  function awake() { document.body.classList.remove('idle'); clearTimeout(idle); if (full) idle = setTimeout(() => full && document.body.classList.add('idle'), 2500); } addEventListener('pointermove', awake); addEventListener('pointerdown', awake); $('leave').onclick = home;

  // ---- The picture: a bar that rolls, a poor signal, and the kind of television
  const KINDS = { ntsc: ['NTSC', 'America and Japan. Our games are made for it.'], pal: ['PAL', 'Australia and most of Europe. The same game in other colours.'], secam: ['SECAM', 'France. The console could show only eight colours.'] }; let standard = 'ntsc';
  try { const s = JSON.parse(localStorage.getItem('picture') ?? '{}'); room.state.bar = !!s.bar; room.state.noise = !!s.noise; if (KINDS[s.standard]) standard = s.standard; } catch { /* a browser may refuse to keep things */ }
  function keep() { try { localStorage.setItem('picture', JSON.stringify({ bar: room.state.bar, noise: room.state.noise, standard })); } catch { /* as above */ } }
  function picture() {
    const tick = (k, name, words) => { const i = make('input', '', { type: 'checkbox', checked: !!room.state[k], onchange: () => { room.state[k] = i.checked; keep(); } }); return make('label', '', { className: 'pick' }, i, make('span', '', {}, make('b', name), make('small', words))); };
    const kind = ([k, [name, words]]) => { const i = make('input', '', { type: 'radio', name: 'standard', checked: standard === k, onchange: () => { standard = k; keep(); if (on === 'games' && inserted && powered) { room.state.snow = 1.2; boot(inserted); } } }); return make('label', '', { className: 'pick' }, i, make('span', '', {}, make('b', name), make('small', words))); };
    return [tick('bar', 'Rolling bar', 'The dark band you see when a camera films an old television.'), tick('noise', 'Noisy picture', 'Snow, ghosts and wobble, as from a poor aerial.'), make('h3', 'The kind of television, for games'), ...Object.entries(KINDS).map(kind), make('p', 'Changing this starts the game again. If a ROM of your own has odd colours, try PAL.', { className: 'note' }), make('p', '', { className: 'links' }, button('Full screen', fill1))];
  }

  // ---- Where you are looking
  function go(view) { look(view); if (view !== 'shelf') wasView = view; draw(); }
  function browse(byHand = true) { shelf = true; shut(); look('shelf'); draw(); filter(); if (byHand && matchMedia('(pointer: fine)').matches) $('find').focus({ preventScroll: true }); }
  function leave() { shelf = false; if (held) { room.send(held.id, 'shelf'); held = null; } room.point(null); go(on === 'radio' ? 'couch' : wasView); }

  // ---- The channel dial
  function channel(n) {
    if (n === 3) { if (on !== 'games') turn('games', true); return; } const c = tv.CHANNELS.find((x) => x.n === n); tv.setLook(c.look); room.state.channel = n; if (on !== 'tv') return turn('tv', true); wake(); if (!powered) power(true); room.state.snow = 1.2; tag = performance.now(); address(); if (panel === 'tv') fill(); draw();
  }
  const film = () => tv.CHANNELS.find((c) => c.look === tv.look()), address = () => history.replaceState(null, '', on === 'tv' && film().n !== 4 ? '#tv/' + film().look : '#' + on), step = (by) => { const i = tv.CHANNELS.findIndex((c) => c.n === (on === 'games' ? 3 : film().n)), many = tv.CHANNELS.length; channel(on === 'radio' ? film().n : tv.CHANNELS[(i + by + many) % many].n); };
  $('channels').append(...tv.CHANNELS.map((c) => { const b = button('', () => channel(c.n)); b.dataset.n = c.n; b.append(make('b', c.label ?? String(c.n)), ' ' + c.name); return b; }));

  // ---- The switch
  function turn(to, byHand) {
    if (byHand) { wake(); if (to === 'tv') loud = true; } if (held || shelf) { if (held) room.send(held.id, 'shelf'); held = null; shelf = false; room.point(null); } on = to; powered = true; trouble = ''; room.state.on = to; document.querySelector(`input[value=${to}]`).checked = true; room.state.wanted = to === 'radio' ? 0 : 1; room.state.snow = 1.5; tag = performance.now(); if (panel !== 'help') shut();
    if (to === 'radio') { tune('radio'); if (byHand) radio.start(audio, out.radio); } else radio.stop(); if (to === 'games') { room.power(!!inserted); if (inserted) play.resume(); } else { play.pause(); room.power(false); } if (to === 'tv') tune('tv'); mix();
    if (to === 'games' && !inserted) browse(false); else go(to === 'radio' ? (byHand ? 'radio' : 'couch') : to === 'games' ? 'tv' : room.view === 'tv' ? 'tv' : 'couch'); if (to !== 'radio') room.state.channel = to === 'games' ? 3 : film().n; address(); draw();
  }
  async function tune(what) { if (what === 'radio') { const was = radio.news?.now?.title; await radio.read(); if (radio.news?.now?.title !== was) caption(); } else try { await tv.tune(); trouble = ''; } catch { if (!tv.on() && on === 'tv') trouble = 'No signal. The picture house is not answering just now.'; } draw(); }
  function power(yes) { powered = yes; room.state.wanted = yes ? 1 : 0; if (on === 'games') { room.power(yes && !!inserted); if (yes && inserted) boot(inserted); else play.stop(); } draw(); }

  // ---- Cartridges
  // The blank one, first on the shelf, asks for a ROM file of your own. It is not a game, so no search or lucky pick finds it
  const BLANK = { id: 'blank', name: 'Load your own ROM', own: true, blank: true };
  function take(id) { if (id === BLANK.id) { if (!shelf) return browse(); $('own').querySelector('input').click(); return; } const c = carts.find((x) => x.id === id); if (!c) return; if (c === inserted) { shelf = false; if (on !== 'games') turn('games', true); else go('tv'); return; } if (held && held !== c) room.send(held.id, 'shelf'); held = c; shelf = true; shut(); room.point(null); look('shelf'); room.send(id, 'held'); draw(); $('do').querySelector('button')?.focus({ preventScroll: true }); }
  function putBack() { room.send(held.id, 'shelf'); held = null; draw(); filter(); }
  function eject() { play.stop(); room.power(false); room.send(inserted.id, 'shelf'); room.booklet(null); inserted = null; trouble = ''; browse(false); }
  async function plug(c) {
    wake(); if (held && held !== c) room.send(held.id, 'shelf'); held = null; shelf = false; if (inserted && inserted !== c) room.send(inserted.id, 'shelf'); if (on === 'tv') tv.hush(); radio.stop(); play.stop(); shut(); room.booklet(null); on = 'games'; room.state.on = 'games'; room.state.channel = 3; document.querySelector('input[value=games]').checked = true; room.state.wanted = 0; room.power(false); inserted = c; powered = true; starting = true; trouble = ''; room.send(c.id, 'slot'); go('console'); if (!c.own) history.replaceState(null, '', '#play/' + c.id); stage.focus({ preventScroll: true });
    await Promise.all([fetchRom(c).catch(() => {}), new Promise((r) => setTimeout(r, 1650))]); if (inserted !== c || on !== 'games') return; room.power(true); room.booklet(c); room.state.wanted = 1; room.state.snow = 1.3; await boot(c); if (inserted === c && on === 'games' && !shelf) { await new Promise((r) => setTimeout(r, 500)); if (inserted === c && on === 'games' && !shelf) go('tv'); }
  }
  async function fetchRom(c) { if (c.bytes) return c.bytes; const r = await fetch(c.rom); if (!r.ok) throw new Error(`${c.rom} ${r.status}`); return (c.bytes = new Uint8Array(await r.arrayBuffer())); }
  async function boot(c) { starting = true; trouble = ''; draw(); try { const b = await fetchRom(c); if (inserted !== c) return; await play.start(b, c.type, volume * 0.7, sw, standard, !c.own); if (on !== 'games') play.pause(); } catch (e) { console.warn(c.id, e); if (inserted === c) trouble = c.own ? 'The console could not run this file. Is it an Atari 2600 ROM?' : 'This cartridge would not start here. Try the game’s page.'; } if (inserted === c) starting = false; draw(); }
  let owned = 0; async function mine(file) {
    if (!file) return; if (file.size > 1 << 20 || file.size < 1024) { browse(false); say('That is not a cartridge', '', []); $('own').firstChild.textContent = 'An Atari 2600 ROM is 2K to 512K'; return; }
    const name = file.name.replace(/\.[^.]*$/, '').replace(/[_]+/g, ' ').replace(/\s*[([].*$/, '').trim().slice(0, 40) || 'My cartridge', c = { id: 'own-' + ++owned, name, line: 'Your own cartridge. It stays in this browser.', own: true, genre: [], players: '12', tags: '', bytes: new Uint8Array(await file.arrayBuffer()) }; carts.push(c); room.addCart(c); list(); shut(); plug(c);
  }

  // ---- Finding one
  const has = (c, ...w) => w.some((v) => c.genre.includes(v)), MOODS = [['Something quick', (c) => has(c, 'arcade')], ['Somewhere to go', (c) => has(c, 'adventure', 'open-world')], ['Something to build', (c) => has(c, 'building', 'management', 'strategy')], ['Something to work out', (c) => has(c, 'puzzle', 'lab', 'life')], ['Two players', (c) => /2/.test(c.players)]], chosen = new Set();
  function matches() { const words = $('find').value.toLowerCase().split(/\s+/).filter(Boolean); return carts.filter((c) => { const t = `${c.name} ${c.line} ${c.tags} ${c.genre.join(' ')}`.toLowerCase(), kinds = [...chosen].filter((i) => i !== 4); return words.every((w) => t.includes(w)) && (!kinds.length || kinds.some((i) => MOODS[i][1](c))) && (!chosen.has(4) || MOODS[4][1](c)); }); }
  function filter() { const m = matches(), ids = new Set(m.map((c) => c.id)); room.show(ids.size === carts.length || !shelf ? null : new Set([...ids, BLANK.id])); for (const li of $('names').children) li.hidden = li.dataset.id !== BLANK.id && !ids.has(li.dataset.id); $('names').dataset.none = m.length ? '' : 'Nothing on the shelf matches that.'; $('lucky').disabled = !m.length; }
  function list() { $('names').replaceChildren(...[BLANK, ...carts].map((c) => { const b = button(c.name, () => take(c.id)); b.onpointerenter = b.onfocus = () => room.point(c.id); b.onpointerleave = b.onblur = () => room.point(null); const li = make('li', '', {}, b); li.dataset.id = c.id; return li; })); filter(); }
  $('moods').append(...MOODS.map(([name], i) => { const b = button(name, () => { chosen.has(i) ? chosen.delete(i) : chosen.add(i); b.setAttribute('aria-pressed', chosen.has(i)); filter(); }); b.setAttribute('aria-pressed', 'false'); return b; }));
  let last = null; $('lucky').onclick = async () => { const m = matches().filter((c) => c !== last && c !== inserted), from = m.length ? m : matches(), it = from[Math.floor(Math.random() * from.length)]; if (!it) return; last = it; $('lucky').disabled = true; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (let i = 0; i < 9; i++) { room.point(from[Math.floor(Math.random() * from.length)].id); await new Promise((r) => setTimeout(r, 60 + i * 14)); if (!shelf || held) break; } $('lucky').disabled = false; if (shelf && !held) take(it.id); };
  $('find').oninput = filter; $('finder').onsubmit = (e) => { e.preventDefault(); const m = matches(); if (m.length) take(m[0].id); }; const pick = $('own').querySelector('input'); pick.onchange = () => { mine(pick.files[0]); pick.value = ''; };
  addEventListener('dragover', (e) => { e.preventDefault(); document.body.classList.add('drop'); }); addEventListener('dragleave', (e) => { if (!e.relatedTarget) document.body.classList.remove('drop'); }); addEventListener('drop', (e) => { e.preventDefault(); document.body.classList.remove('drop'); mine(e.dataTransfer.files[0]); });

  // ---- The console's switches, in the room and as buttons
  const flips = {}; function flip(id, down) {
    if (id === 'power') { if (down) { if (on !== 'games') return turn('games', true); if (!inserted) return browse(); power(!powered); } } else if (id === 'select' || id === 'reset') { room.flip(id, down); play.flip(id, down); return; } else if (down) { sw[id] = !sw[id]; play.flip(id, sw[id]); }
    marks();
  }
  function marks() { room.flip('power', on === 'games' && powered && !!inserted); for (const k of ['color', 'left', 'right']) room.flip(k, sw[k]); if (!flips.power) return; flips.power.textContent = powered ? 'Power on' : 'Power off'; flips.color.textContent = sw.color ? 'Colour' : 'Black and white'; flips.left.textContent = 'Left ' + (sw.left ? 'A' : 'B'); flips.right.textContent = 'Right ' + (sw.right ? 'A' : 'B'); }
  for (const id of ['power', 'color', 'left', 'right', 'select', 'reset']) { const b = (flips[id] = make('button', { select: 'Select', reset: 'Reset' }[id] ?? '', { type: 'button' })); if (id === 'left' || id === 'right') b.title = 'Difficulty: A is harder'; if (id === 'select' || id === 'reset') { b.onpointerdown = () => flip(id, true); b.onpointerup = b.onpointerleave = b.onpointercancel = () => flip(id, false); b.onclick = (e) => { if (!e.detail) { flip(id, true); setTimeout(() => flip(id, false), 120); } else stage.focus({ preventScroll: true }); }; } else b.onclick = (e) => { flip(id, true); if (e.detail) stage.focus({ preventScroll: true }); }; $('switches').append(b); } marks();

  // ---- The joystick: keys, and buttons under a thumb
  const KEYS = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Space: 'fire', KeyA: 'left', KeyD: 'right', KeyW: 'up', KeyS: 'down', KeyJ: 'left2', KeyL: 'right2', KeyI: 'up2', KeyK: 'down2', KeyB: 'fire2' }, joy = room.state.joy, dirs = {};
  function press(k, down) { for (const e of document.querySelectorAll(`#panel [data-k="${k}"]`)) e.classList.toggle('down', down); }
  function push(k, down) { dirs[k] = down; press(k, down); joy.x = (dirs.right ? 1 : 0) - (dirs.left ? 1 : 0); joy.y = (dirs.up ? 1 : 0) - (dirs.down ? 1 : 0); joy.fire = !!dirs.fire; play.press(k, down); }
  const canPlay = () => on === 'games' && inserted && !shelf && (!panel || docked(panel)) && [stage, document.body].includes(document.activeElement);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (panel) shut(); else if (held) putBack(); else if (shelf) leave(); else if (full) home(); else go('couch'); return; } if (full && on === 'radio' && ['ArrowRight', 'ArrowLeft', 'Space'].includes(e.code) && e.target.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat) lights?.next(e.code === 'ArrowLeft' ? -1 : 1); return; } if (e.code === 'KeyF' && !shelf && !e.metaKey && !e.ctrlKey && !e.altKey && [stage, document.body].includes(document.activeElement)) return full ? home() : fill1(); if (on !== 'radio' && /^Digit[02-9]$/.test(e.code) && [stage, document.body].includes(document.activeElement) && !shelf && !e.metaKey && !e.ctrlKey && !e.altKey) return channel(Math.max(3, +e.code[5] || 10)); if (!canPlay() || e.metaKey || e.ctrlKey || e.altKey) return; const f = { F1: 'select', F2: 'reset' }[e.code]; if (f || KEYS[e.code]) e.preventDefault(); if (e.repeat) return; if (f) { flip(f, true); press(f, true); } else if (KEYS[e.code]) push(KEYS[e.code], true); });
  addEventListener('keyup', (e) => { const f = { F1: 'select', F2: 'reset' }[e.code]; if (f) { press(f, false); flip(f, false); } else if (dirs[KEYS[e.code]]) push(KEYS[e.code], false); }); addEventListener('blur', () => { for (const k in dirs) if (dirs[k]) push(k, false); });
  const pad = $('pad'), thumbs = new Map(), under = (e) => document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-key]')?.dataset.key; const thumb = (e, k) => { const was = thumbs.get(e.pointerId); if (was === k) return; if (was) push(was, false); if (k) { thumbs.set(e.pointerId, k); push(k, true); } else thumbs.delete(e.pointerId); };
  pad.addEventListener('pointerdown', (e) => { e.preventDefault(); e.target.releasePointerCapture?.(e.pointerId); thumb(e, under(e)); }); pad.addEventListener('pointermove', (e) => { if (thumbs.has(e.pointerId)) { const k = under(e); if (k) thumb(e, k); } }); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => thumbs.has(e.pointerId) && thumb(e, null)); pad.addEventListener('contextmenu', (e) => e.preventDefault());

  // ---- The panel: the guide, the station, and about
  function shut() { if (!panel) return; if (paused) play.resume(); paused = false; panel = null; room.side(0); $('panel').className = ''; $('panel').hidden = true; draw(); }
  let papers = null, paused = false, shownInfo = ''; const reading = (n) => n === 'paper' || n === 'magazine', words2 = new Map(), docked = (n) => innerWidth > 1000 && !reading(n), current = () => held ?? inserted;
  const subject = () => (on === 'radio' ? 'song:' + radio.news?.now?.title : tv.isCard() ? 'card' : 'film:' + tv.on()?.film.id);
  function toggle(name) { if (panel === name) return shut(); if (panel) shut(); if (name === 'info' && on === 'games') name = current()?.manual ? 'manual' : 'controls'; panel = name; if (name === 'tv' && !tv.on()) tune('tv').then(() => panel === 'tv' && fill()); $('panel').className = reading(name) ? 'read ' + name : name; room.side(docked(name) ? (name === 'manual' ? 560 : 430) : 0); if (!docked(name) && on === 'games' && inserted && powered) { paused = true; play.pause(); } $('panel').hidden = false; fill(); if (docked(name) && on === 'games' && inserted && !shelf && name === 'controls') stage.focus({ preventScroll: true }); else $('panel-name').focus({ preventScroll: true }); $('panel').scrollTop = 0; draw(); }
  const row = (time, title, about, links = [], cls = '') => make('li', '', { className: cls }, make('time', time), make('div', '', {}, make('b', title), ...(about ? [make('p', about)] : []), ...(links.length ? [make('p', '', { className: 'links' }, ...links)] : [])));
  function fill() {
    const b = $('panel-body'), title = (t) => ($('panel-name').textContent = t);
    if (reading(panel)) print(panel, b, title);
    if (panel === 'picture') { title('Picture'); b.replaceChildren(...picture()); }
    if (panel === 'info') about(b, title);
    if (panel === 'manual') { const c = current(); if (!c?.manual) return shut(); title(c.name); const f = make('iframe', '', { src: c.manual, title: `${c.name}: the manual`, sandbox: 'allow-popups' + (c.manual.startsWith('https:') ? ' allow-scripts allow-same-origin' : '') }); b.replaceChildren(f); }
    if (panel === 'controls') { const c = current(); title('Controls'); b.replaceChildren(...board(c)); }
    if (panel === 'help') { title('About Switchbox'); b.replaceChildren($('help-text').content.cloneNode(true)); }
    if (panel === 'tv') { title('TV guide'); let show = ''; const chans = make('ul', '', { className: 'chans' }, ...tv.CHANNELS.map((c) => { const b = button('', () => channel(c.n)); b.append(make('b', c.label ?? String(c.n)), make('span', c.name)); b.setAttribute('aria-pressed', c.n === room.state.channel && on !== 'radio'); return make('li', '', {}, b, make('p', c.look ? tv.describe(c.look) : 'The console. Put a cartridge in and play.')); })); const rows = tv.guide().flatMap((x, i) => { const head = x.show !== show ? [make('li', x.show, { className: 'show' })] : []; show = x.show; return [...head, row(i ? clock(x.starts) : 'Now', tv.full(x.film), x.film.by ?? '', safe(x.film.page) ? [link('Watch the original', x.film.page)] : [], i ? '' : 'live')]; }); const none = !rows.length && [make('p', trouble || 'Fetching the programme…')]; const channels = [make('h3', 'Channels'), make('p', 'Channels 4 to 8 show the same film at the same moment, on five different screens. Channel 9 is a test card. Channel 10 is the original film, at that same moment.'), chans]; b.replaceChildren(make('h3', 'What’s on'), make('p', 'Switchbox TV, showing The All-Day Picture House. Times are yours.'), ...(none || [make('ol', '', { className: 'list' }, ...rows)]), ...channels, make('p', '', {}, link('The whole programme, and five ways to see it', tv.HOUSE))); }
    if (panel === 'radio') {
      title('Switchbox Radio'); const n = radio.news, item = (x, live) => { const c = cartFor(x); return row(live ? 'Now' : clock(x.started * 1000), x.title, [x.game, x.about].filter(Boolean).join('. '), [...(c ? [button('Play the game', () => take(c.id))] : []), ...(safe(x.link) ? [link(c ? 'Its page' : 'More about it', x.link)] : []), ...(safe(x.lyrics) ? [link('Lyrics', x.lyrics)] : [])], live ? 'live' : ''); };
      b.replaceChildren(make('ol', '', { className: 'list' }, ...(n ? [item(n.now, true)] : []), make('li', 'Coming up', { className: 'show' }), ...radio.shows().map((x) => row(clock(x.starts), x.name, '')), make('li', 'Just played', { className: 'show' }), ...(n?.played ?? []).map((x) => item(x))), make('p', '', {}, link('The station’s page', radio.SITE)));
    }
  }
  // The keys, drawn as they sit. They light up as you press them.
  const cap = (k, text, cls = '') => { const e = make('kbd', text, { className: 'cap ' + cls }); e.dataset.k = k; return e; };
  function board(c) {
    const set = (two) => make('div', '', { className: 'keys' }, make('div', '', { className: 'dirs' }, cap('up' + two, two ? 'I' : '▲\uFE0E', 'u'), cap('left' + two, two ? 'J' : '◀\uFE0E', 'l'), cap('down' + two, two ? 'K' : '▼\uFE0E', 'd'), cap('right' + two, two ? 'L' : '▶\uFE0E', 'r')), make('div', '', { className: 'fires' }, cap('fire' + two, two ? 'B' : 'Space', two ? '' : 'wide'), make('span', 'Fire')));
    return [make('p', 'The joystick', { className: 'kind' }), set(''), ...(c && /2/.test(c.players) ? [make('p', 'Second player', { className: 'kind' }), set('2')] : []), make('div', '', { className: 'keys sw' }, cap('select', 'F1'), make('span', 'Select'), cap('reset', 'F2'), make('span', 'Reset'), make('kbd', 'Esc', { className: 'cap' }), make('span', 'Sit back')), make('p', 'W A S D and a gamepad work too. On a Mac laptop, hold Fn for F1 and F2.', { className: 'note' }),
      ...(c?.keys?.length ? [make('h3', c.name), make('dl', '', { className: 'does' }, ...c.keys.flatMap(([k, v]) => [make('dt', k), make('dd', v)]))] : []), ...(c?.id === 'spell-caster' ? [make('p', 'You can also speak your spells, on the game’s own page.')] : []), make('p', '', { className: 'links' }, ...(c?.manual ? [button('Read the manual', () => toggle('manual'))] : []), ...(c?.page ? [link('The game’s page', c.page)] : []))];
  }
  // The back story: of the film from the picture house's guide, and of the song from its page of lyrics
  async function about(b, title) {
    shownInfo = subject(); const key = shownInfo, still = () => panel === 'info' && shownInfo === key;
    if (on === 'tv' && tv.isCard()) {
      title('Test card'); const part = (h, t) => [make('h3', h), make('p', t)];
      return b.replaceChildren(make('p', 'Television stations showed a card like this when there was nothing on, so that people could set up their televisions. This one is a real Atari 2600 cartridge. The console has no memory for a picture, so it draws every line as the beam goes past.'),
        ...part('The colour bars and the greys', 'The background, changed as the beam crosses. From the left: white, yellow, cyan, green, magenta, red, blue and black. Below them are all eight of the console’s greys, black included.'),
        ...part('The grid and the edge blocks', 'The playfield, 40 blocks across. The grid shows whether the picture is straight, and the edges whether any of it is lost.'), ...part('The circle', 'The two missiles, one for each side, moved a little on every line. If it looks like an egg, the picture is stretched.'), ...part('The centre line', 'The ball.'),
        ...part('The name and the stripes', 'The two players, each shown three times and changed in the middle of the line. A poor television runs the finest stripes together.'), ...part('The tone', 'About 1,000 beats a second. On the cartridge, the fire button turns it on and off.'),
        make('p', '', { className: 'links' }, make('a', 'Download the cartridge', { href: 'testcard.bin', download: 'switchbox-test-card.bin' }), link('How it is made', 'https://github.com/retroverse-studios/switchbox/tree/main/testcard')));
    }
    if (on === 'tv') {
      const f = tv.on()?.film; if (!f) return title('Nothing is on'); title(tv.full(f)); if (f.guide) return b.replaceChildren(make('p', 'This is the picture house telling you what is coming up.'));
      let films = {}; try { films = await tv.stories(); } catch { /* the film's own line will do */ } if (!still()) return; const n = films[f.id] ?? { story: f.about };
      b.replaceChildren(make('p', f.by ? 'By ' + f.by : '', { className: 'by' }), ...[['', n.story], ['The story behind it', n.back], ['What we show', n.here]].flatMap(([h, t]) => (t ? [...(h ? [make('h3', h)] : []), make('p', t)] : [])), ...(f.sound ? [make('p', `The sound: ${f.sound}.`, { className: 'note' })] : []), make('p', '', { className: 'links' }, ...(safe(f.page) ? [link('Watch the original', f.page)] : []), ...(n.more ?? []).filter((m) => safe(m[1])).map((m) => link(m[0], m[1])))); return;
    }
    const s = radio.news?.now; if (!s) { title('Nothing is on'); return b.replaceChildren(); } const c = cartFor(s); title(s.title);
    const top = [...(safe(s.image) ? [make('img', '', { src: s.image, alt: s.game ? `A picture from ${s.game}` : '', className: 'art' })] : []), make('p', [s.game, s.about].filter(Boolean).join('. ')), make('p', '', { className: 'links' }, ...(c ? [button(`Play ${c.name}`, () => take(c.id))] : []), ...(safe(s.link) ? [link(c ? 'The game’s page' : 'More about it', s.link)] : []))]; b.replaceChildren(...top); if (!safe(s.lyrics)) return;
    if (!words2.has(s.lyrics)) try { const d = new DOMParser().parseFromString(await (await fetch(s.lyrics)).text(), 'text/html'); for (const br of d.querySelectorAll('br')) br.replaceWith('\n'); words2.set(s.lyrics, [...d.querySelectorAll('.doc p')].map((p) => ({ head: !!p.querySelector('strong') && p.textContent === p.querySelector('strong').textContent, text: p.textContent.replace(/ *\n+ */g, '\n').trim() })).filter((p) => p.text && !/^Listen, or download/.test(p.text))); } catch { words2.set(s.lyrics, []); }
    if (!still()) return; const lines = words2.get(s.lyrics), body = lines.findIndex((l) => l.head); b.replaceChildren(...top, ...(body > 0 ? lines.slice(0, body).map((l) => make('p', l.text)) : []), ...(body >= 0 ? [make('h3', 'The words'), ...lines.slice(body).map((l) => make('p', l.text, { className: l.head ? 'kind' : 'verse' }))] : []), make('p', '', { className: 'links' }, link('The song’s page', s.lyrics)));
  }
  async function print(which, b, title) {
    try { papers ??= await (await fetch('papers.json')).json(); } catch { title('It has not been delivered'); b.replaceChildren(); return; } if (panel !== which) return; const p = papers[which], cart = (id) => carts.find((c) => c.id === id); title(p.name);
    const foot = (s) => { const c = cart(s.cart); return make('p', '', { className: 'links' }, ...(c ? [button(`Play ${c.name}`, () => take(c.id))] : []), ...(safe(s.link) ? [link(s.go, s.link)] : c?.page ? [link('The game’s page', c.page)] : [])); };
    const story = (s, i) => { const c = cart(s.cart), pic = c && make('div', '', { className: 'pic' }); if (pic) pic.style.backgroundPosition = `${(c.at % 6) * 20}% ${Math.floor(c.at / 6) * 20}%`; return make('article', '', { className: i ? '' : 'lead' }, make('p', s.kind, { className: 'kind' }), make('h3', s.title), ...(s.by ? [make('p', s.by, { className: 'by' })] : []), ...(pic ? [pic] : []), ...s.text.map((t) => make('p', t)), foot(s)); };
    const ad = (s) => make('aside', '', { className: 'ad' }, make('h3', s.title), make('p', s.text), foot(s)); const items = p.stories.map(story); (p.ads ?? []).forEach((s, i) => items.splice(2 + i * 2 + i, 0, ad(s)));
    b.replaceChildren(make('p', [p.line, p.issue, p.price].filter(Boolean).join('  ·  '), { className: 'mast' }), make('div', '', { className: 'pages' }, ...items), make('p', p.small, { className: 'small' }));
  }
  for (const k of ['paper', 'magazine']) $(k).onclick = () => toggle(k); $('help').onclick = () => toggle('help'); $('panel').querySelector('.shut').onclick = shut;

  // ---- Clicks in the room
  room.act((act, down) => {
    const [kind, id] = act.split(':'); if (kind === 'switch') return flip(id, down); if (kind === 'joy') return push(id, down); if (kind === 'read') return toggle(id); if (kind === 'manual') return toggle(inserted?.manual ? 'manual' : 'controls'); if (kind === 'curtains') { room.state.shut = !room.state.shut; return; } if (kind === 'info') { if (id === 'radio' && on !== 'radio') turn('radio', true); else if (id === 'tv' && on === 'radio') turn('tv', true); return toggle('info'); } if (kind === 'cart') { if (held?.id === id) return plug(held); return take(id); } if (shelf) return leave(); if (kind === 'turn') return turn(id, true); if (kind === 'channel') return step(1); if (kind === 'tune') return channel(+id); if (kind === 'guide') return toggle('tv'); if (kind === 'lamp') { room.state.night = !room.state.night; return; } if (kind === 'louder') { wake(); setVolume(volume > 0.95 ? 0 : Math.min(1, volume + 0.2)); return; }
    if (kind === 'radio') return on === 'radio' ? go(room.view === 'radio' ? 'couch' : 'radio') : turn('radio', true); if (kind === 'screen') { if (on === 'radio') return turn('tv', true); if (full) return; if (room.view === 'tv') return on === 'games' && inserted ? undefined : go('couch'); return go('tv'); } if (kind === 'console') { if (on === 'games' && inserted) return go(room.view === 'console' ? 'tv' : 'console'); return turn('games', true); }
  });
  room.over((hit, x, y) => { const t = $('tip'), kind = hit?.act.split(':')[0], words = !hit ? '' : kind === 'screen' ? (on === 'radio' ? 'Turn the television on' : room.view === 'tv' ? 'Sit back' : 'Move closer') : kind === 'curtains' ? (room.state.shut ? 'Open the curtains' : 'Close the curtains') : hit.name; t.textContent = words; t.classList.toggle('up', !!words && !(kind === 'screen' && ['tv', 'full'].includes(room.view))); if (words) t.style.transform = `translate(${Math.min(x + 14, innerWidth - t.offsetWidth - 10)}px, ${y + 18}px)`; });
  stage.addEventListener('pointerdown', () => $('tip').classList.remove('up'));
  function setVolume(v) { volume = v; $('volume').querySelector('input').value = Math.round(v * 100); mix(); } $('volume').querySelector('input').oninput = (e) => { wake(); setVolume(e.target.value / 100); };
  for (const i of document.querySelectorAll('input[name=on]')) i.addEventListener('change', () => turn(i.value, true)); for (const e of ['playing', 'pause', 'error', 'waiting']) radio.air.addEventListener(e, draw);

  // ---- The glass and the dial, painted for every picture
  const words = (a, b) => { g.fillStyle = '#11235e'; g.fillRect(0, 0, 640, 480); g.textAlign = 'center'; g.fillStyle = '#f3e6c8'; g.font = '800 46px "Avenir Next Condensed", Arial, sans-serif'; g.fillText(a, 320, 230, 560); g.font = '600 27px "Avenir Next Condensed", Arial, sans-serif'; g.fillText(b, 320, 282, 560); };
  let ticks = 0; room.every((dt) => {
    room.state.play = radio.playing(); room.state.sound = radio.loudness(); radio.paint(d, 512, 192, dt, on === 'radio');
    if (on === 'tv') { if (!tv.paint(g, 640, 480)) words('SWITCHBOX TV', trouble ? 'NO SIGNAL' : 'WARMING UP'); const age = performance.now() - tag; if (age < 4200) { g.globalAlpha = Math.min(1, (4200 - age) / 500); g.textAlign = 'left'; g.font = '800 34px Menlo, monospace'; g.fillStyle = '#000'; const sign = `${film().n}  ${film().name.toUpperCase()}`; g.fillText(sign, 43, 65); g.fillStyle = '#6dff7c'; g.fillText(sign, 40, 62); g.globalAlpha = 1; } }
    else if (on === 'games') { if (inserted && play.isRunning() && !starting) { g.imageSmoothingEnabled = true; g.drawImage(play.screen, 0, 0, 640, 480); } else if (inserted) words(inserted.name.toUpperCase(), trouble ? 'WILL NOT START' : 'LOADING'); else words('NO CARTRIDGE', 'TAKE ONE OFF THE SHELF'); }
    if ((ticks += dt) > 0.5) { ticks = 0; draw(); }
  });
  setInterval(() => { if (on === 'radio') tune('radio'); if (panel === 'tv') fill(); }, 10000); setInterval(() => { if (on === 'tv') tune('tv'); }, 60000);
  document.addEventListener('visibilitychange', () => { if (on === 'games' && inserted && powered) document.hidden ? play.pause() : play.resume(); });
  new ResizeObserver(() => { room.foot($('bar').offsetHeight); document.body.style.setProperty('--foot', $('bar').offsetHeight + 'px'); }).observe($('bar')); window.switchbox = { room, play, get lights() { return lights; }, state: () => ({ on, view: room.view, inserted: inserted?.id, held: held?.id, starting, trouble, loud, full, lights: lights?.state(), standard, powered, volume, shelf, sound: radio.loudness(), radio: radio.playing() }) };

  // ---- Come in
  const want = location.hash.slice(1).replace('tv/moviecart', 'tv/fine-cells'), [first, id] = want.split('/'); if (first === 'tv' && id && tv.CHANNELS.some((c) => c.look === id)) tv.setLook(id); mix(); turn(['radio', 'games'].includes(first) ? first : 'tv', false);
  fetch('games.json').then((r) => r.json()).then((all) => { carts = all.map((c, at) => ({ ...c, at })); [BLANK, ...carts].forEach((c) => room.addCart(c)); list(); const sheet = new Image(); sheet.onload = () => room.dress(sheet); sheet.src = 'labels.jpg'; if (first === 'play' && carts.some((c) => c.id === id)) take(id); }).catch((e) => { console.warn(e); $('names').dataset.none = 'The shelf would not load.'; });
}
