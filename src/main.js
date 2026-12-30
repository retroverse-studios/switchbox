// The gateway: one switch, three things to do. This file joins the room, the radio, the television and the console.
import { canvas } from './paint.js';
import { makeRoom } from './room.js';
import * as tv from './tv.js';
import { makeLights } from './lights.js';
import * as radio from './radio.js';
import * as play from './play.js';
import * as S from './shelves.js';
import * as store from './keep.js';
const $ = (id) => document.getElementById(id), make = (tag, text = '', more = {}, ...kids) => { const e = Object.assign(document.createElement(tag), { textContent: text }, more); if (kids.length) e.append(...kids); return e; };
const safe = (u) => (/^https:\/\//.test(u ?? '') ? u : null), link = (text, href) => make('a', text, { href, target: '_blank', rel: 'noopener' }), button = (text, onclick, main) => make('button', text, { type: 'button', onclick, className: main ? 'main' : '' }), clock = (ms) => new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const [glass, g] = canvas(640, 480), [dial, d] = canvas(512, 192), stage = $('stage'); let room;
try { room = makeRoom(stage, glass, dial, tv.CHANNELS); } catch (e) { console.warn(e); document.body.classList.add('plain'); $('flat').hidden = false; }
if (room) open();

function open() {
  let on = 'tv', loud = false, volume = 0.7, airVolume = 0.7, along = false, audio = null, out = null, carts = [], held = null, inserted = null, starting = false, trouble = '', tag = 0, shelf = false, powered = true, panel = null, wasView = 'couch';
  const sw = { color: true, left: false, right: false };

  // ---- Sound. A browser allows it only after a click or a key.
  function wake() { if (!audio) { audio = new AudioContext(); out = { tv: audio.createGain(), radio: audio.createGain(), tone: audio.createGain() }; const soft = audio.createBiquadFilter(); soft.frequency.value = 5000; out.tv.connect(soft).connect(audio.destination); out.radio.connect(audio.destination); out.tone.connect(audio.destination); mix(); } audio.resume(); }
  const level = (v = volume) => (panel === 'trailer' || panel === 'tune' ? 0 : v);      // the room is quiet while its trailer or its song plays
  function mix() { room.state.volume = on === 'radio' ? airVolume : volume; if (out) { out.tv.gain.value = loud ? level() * 0.6 : 0; out.radio.gain.value = level(airVolume); out.tone.gain.value = level(); } play.volume(level() * 0.7); }
  // The test card's tone: a square wave at the pitch the console makes, 3579545 / 114 / 32
  let tone = null; function hum(want) { if (want && !tone) { wake(); const o = audio.createOscillator(), g = audio.createGain(); o.type = 'square'; o.frequency.value = 3579545 / 114 / 32; g.gain.value = 0.08; o.connect(g).connect(out.tone); o.start(); tone = o; } else if (!want && tone) { tone.stop(); tone = null; } }
  setInterval(() => { if (tone && !(on === 'tv' && tv.isCard() && powered)) { hum(false); draw(); } if (on === 'tv' && loud && powered && !tv.isCard()) tv.listen(audio, out?.tv); else tv.hush(); tv.original(on === 'tv' && powered, loud ? level() * 0.6 : 0); }, 200);

  // ---- The radio in the background: it plays on while the television or the console has the switch
  const airing = () => radio.playing() || radio.tuning(), radioOn = () => { wake(); if (!airing()) radio.start(audio, out.radio); };
  function keepOn(v) { along = v; $('along').querySelector('input').checked = v; if (on !== 'radio') { if (v) { radioOn(); tune('radio'); } else { radio.stop(); if (panel === 'song') shut(); } } draw(); }
  $('along').querySelector('input').onchange = (e) => keepOn(e.target.checked); $('onair').onclick = () => toggle('song');

  // ---- The bar: what is on, and what you can do about it
  function say(title, about, things) {
    if ($('title').textContent !== title) $('title').textContent = title; if ($('about').textContent !== about) $('about').textContent = about;
    const key = things.map((t) => t.textContent + (t.href ?? '')).join('|'); if ($('do').dataset.key === key) return; const i = [...$('do').children].indexOf(document.activeElement); $('do').dataset.key = key; $('do').replaceChildren(...things); if (i >= 0) $('do').children[Math.min(i, things.length - 1)]?.focus();
  }
  const near = () => (['tv', 'radio', 'console'].includes(room.view) ? button('Sit back', () => go('couch')) : button('Move closer', () => go(on === 'radio' ? 'radio' : 'tv')));
  const cartFor = (n) => { const flat = (u) => (u ?? '').replace(/[?#].*$/, '').replace(/\/$/, ''); if (/^https:\/\/two-voices\./.test(n?.link ?? '')) return carts.find((c) => c.set === 'two-voices' && c.tags.includes(n.title)) ?? carts.find((c) => c.set === 'two-voices'); return carts.find((c) => c.name === n?.game) ?? carts.find((c) => c.page && flat(c.page) === flat(n?.link)); };
  function draw() {
    if ((panel === 'info' || panel === 'song') && subject() !== shownInfo) fill();
    document.body.dataset.on = on; document.body.dataset.view = room.view; $('finder').hidden = !shelf || !!held; $('now').hidden = $('do').hidden = shelf && !held; $('switches').hidden = !(on === 'games' && inserted && !shelf); $('mix').hidden = shelf; $('volume').hidden = on === 'radio'; $('air').hidden = on !== 'radio' && !along; const tune1 = along && on !== 'radio' && radio.news?.now?.title; $('onair').hidden = !tune1; if (tune1 && $('onair').textContent !== '♪ ' + tune1) { $('onair').textContent = '♪ ' + tune1; $('onair').setAttribute('aria-label', 'On the radio: ' + tune1); } $('channels').hidden = on !== 'tv' || shelf || !!held; for (const b of $('channels').children) b.setAttribute('aria-pressed', +b.dataset.n === room.state.channel); $('pad').hidden = !(on === 'games' && inserted && !shelf && powered && !panel && matchMedia('(pointer: coarse)').matches);
    if (held) return say(held.name, held.warn ? `${held.warn} ${held.line}` : held.line, [button('Plug it in', () => plug(held), true), button(held.manual ? 'Read the manual' : 'Controls', () => toggle(held.manual ? 'manual' : 'controls')), ...(held.page ? [link(held.go ?? 'The game’s page', held.page)] : []), button(held.own ? 'Rename or move' : 'Move or hide', () => { const id = held.id; putBack(); tidyUp(id); }), button('Put it back', putBack)]);
    if (shelf) return;
    if (on === 'radio') {
      const n = radio.news?.now, c = cartFor(n), talk = airing();
      return say(n?.title ?? 'Switchbox Radio', n ? [`${radio.news.show}.`, n.about].filter(Boolean).join(' ') : 'The station is not answering just now.', [button(talk ? 'Radio off' : 'Radio on', () => { if (talk) radio.stop(); else radioOn(); draw(); }, !talk), ...(c ? [button(`Play ${c.name}`, () => take(c.id), talk)] : []), ...(n ? [button('About this song', () => toggle('info'))] : []), button('What’s on', () => toggle('radio')), button('Full screen', fill1), near()]);
    }
    if (on === 'tv' && powered && tv.isCard()) return say('Test card', `Channel ${film().n}. Colour bars, greys and a circle, drawn by an Atari 2600.`, [button(tone ? 'Tone off' : 'Tone on', () => { hum(!tone); draw(); }), button('About this card', () => toggle('info')), button('TV guide', () => toggle('tv')), button('Picture', () => toggle('picture')), button('Full screen', fill1), near()]);
    if (on === 'tv') {
      const o = powered && tv.on(); if (!o) return say(powered ? 'Switchbox TV' : 'The television is off', trouble || (powered ? 'Warming up…' : ''), powered ? [] : [button('Turn it on', () => power(true), true)]);
      const left = Math.ceil(o.left); return say(tv.full(o.film), `Channel ${film().n}, ${film().name}. ${o.show}. Next: ${o.next.title}, in ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`, [button(loud ? 'Sound off' : 'Sound on', () => { wake(); loud = !loud; mix(); draw(); }, !loud), ...(o.film.guide ? [] : [button('About this film', () => toggle('info'))]), button('TV guide', () => toggle('tv')), button('Picture', () => toggle('picture')), button('Full screen', fill1), ...(safe(o.film.page) ? [link('Watch the original', o.film.page)] : []), near()]);
    }
    if (!inserted) return say('No cartridge', trouble || 'Take one off the shelf.', [button('Find a cartridge', () => browse(), true)]);
    say(inserted.name, trouble || (!powered ? 'The console is off.' : starting ? 'Loading…' : matchMedia('(pointer: coarse)').matches ? inserted.line : `${inserted.how ?? 'Arrow keys move, Space fires.'} ${inserted.line}`), [button('Another cartridge', () => browse(), !!trouble), ...(inserted.manual ? [button('Manual', () => toggle('manual'))] : []), button('Controls', () => toggle('controls')), button('Picture', () => toggle('picture')), button('Full screen', fill1), ...(room.view === 'console' ? [] : [button('See the console', () => go('console'))]), near(), button('Take it out', eject), ...(inserted.page ? [link(inserted.go ?? 'The game’s page', inserted.page)] : [])]);
  }

  // ---- Only the room: the bar folds away, and its button fades until the mouse moves
  let bare = false; function fold(v) { bare = v; document.body.classList.toggle('bare', v); $('fold').textContent = v ? 'Show the bar' : 'Hide the bar'; $('fold').setAttribute('aria-expanded', !v); awake(); }
  $('fold').onclick = (e) => { fold(!bare); if (e.detail) stage.focus({ preventScroll: true }); };      // after a click the keys go back to the game

  // ---- Full screen: the glass fills the window. Where the browser cannot fill the display, as on some phones, it fills the page.
  let full = false, native = false, idle = 0; function look(v) { if (v !== 'shelf') shutDrawer(); if (full && v !== 'full') { full = false; document.body.classList.remove('full', 'lit'); if (room.state.rest) { room.state.rest = false; lights?.stop(); } if (document.fullscreenElement) document.exitFullscreen(); native = false; } room.look(v); }
  // The radio has no picture, so its full screen is patterns made from the sound
  let lights = null, sleeve = 0, pattern = ''; const home = () => go(on === 'radio' ? 'radio' : 'tv');
  function caption() { if (!full || on !== 'radio') return; const n = radio.news?.now; $('song').textContent = n?.title ?? 'Switchbox Radio'; $('song-from').textContent = [n?.game, pattern].filter(Boolean).join('  ·  '); $('sleeve').classList.add('up'); clearTimeout(sleeve); sleeve = setTimeout(() => $('sleeve').classList.remove('up'), 6000); }
  function dream() { radioOn(); try { lights ??= makeLights($('lights'), radio.ear); } catch (e) { console.warn('patterns', e); } if (!lights) return false; room.state.rest = true; document.body.classList.add('lit'); lights.start((name) => { pattern = name; caption(); }); return true; }
  $('lights').addEventListener('click', () => lights?.next(1)); $('next').onclick = () => lights?.next(1);
  async function fill1() { shut(); full = true; if (on !== 'radio') look('full'); else if (!dream()) { full = false; return; } document.body.classList.add('full'); awake(); draw(); stage.focus({ preventScroll: true }); try { await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); native = true; if (!full) document.exitFullscreen(); } catch { native = false; } }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && native && full) home(); });
  function awake() { document.body.classList.remove('idle'); clearTimeout(idle); if (full || bare) idle = setTimeout(() => (full || bare) && document.body.classList.add('idle'), 2500); } addEventListener('pointermove', awake); addEventListener('pointerdown', awake); $('leave').onclick = home;

  // ---- The picture: black and white, a bar that rolls, a poor signal, and the kind of television
  const KINDS = { ntsc: ['NTSC', 'America and Japan. Our games are made for it.'], pal: ['PAL', 'Australia and most of Europe. The same game in other colours.'], secam: ['SECAM', 'France. The console could show only eight colours.'] }; let standard = 'ntsc';
  try { const s = JSON.parse(localStorage.getItem('picture') ?? '{}'); room.state.bar = !!s.bar; room.state.noise = !!s.noise; room.state.grey = !!s.grey; if (KINDS[s.standard]) standard = s.standard; } catch { /* a browser may refuse to keep things */ }
  function keep() { try { localStorage.setItem('picture', JSON.stringify({ bar: room.state.bar, noise: room.state.noise, grey: room.state.grey, standard })); } catch { /* as above */ } }
  function picture() {
    const tick = (k, name, words) => { const i = make('input', '', { type: 'checkbox', checked: !!room.state[k], onchange: () => { room.state[k] = i.checked; keep(); } }); return make('label', '', { className: 'pick' }, i, make('span', '', {}, make('b', name), make('small', words))); };
    const kind = ([k, [name, words]]) => { const i = make('input', '', { type: 'radio', name: 'standard', checked: standard === k, onchange: () => { standard = k; keep(); if (on === 'games' && inserted && powered) { room.state.snow = 1.2; boot(inserted); } } }); return make('label', '', { className: 'pick' }, i, make('span', '', {}, make('b', name), make('small', words))); };
    return [tick('grey', 'Black and white', 'As on a set from before colour, for the films and the games.'), tick('bar', 'Rolling bar', 'The dark band you see when a camera films an old television.'), tick('noise', 'Noisy picture', 'Snow, ghosts and wobble, as from a poor aerial.'), make('h3', 'The kind of television, for games'), ...Object.entries(KINDS).map(kind), make('p', 'Changing this starts the game again. If a ROM of your own has odd colours, try PAL.', { className: 'note' }), make('p', '', { className: 'links' }, button('Full screen', fill1))];
  }

  // ---- Where you are looking
  function go(view) { look(view); if (view !== 'shelf') wasView = view; draw(); }
  function browse(byHand = true) { shelf = true; $('note').textContent = ''; shut(); look('shelf'); draw(); filter(); if (byHand && matchMedia('(pointer: fine)').matches) $('find').focus({ preventScroll: true }); }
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
    if (to === 'radio') { tune('radio'); if (byHand) radioOn(); } else if (!along) radio.stop(); else if (byHand) radioOn(); if (to === 'games') { room.power(!!inserted); if (inserted) play.resume(); } else { play.pause(); room.power(false); } if (to === 'tv') tune('tv'); mix();
    if (to === 'games' && !inserted) browse(false); else go(to === 'radio' ? (byHand ? 'radio' : 'couch') : to === 'games' ? 'tv' : room.view === 'tv' ? 'tv' : 'couch'); if (to !== 'radio') room.state.channel = to === 'games' ? 3 : film().n; address(); draw();
  }
  async function tune(what) { if (what === 'radio') { const was = radio.news?.now?.title; await radio.read(); if (radio.news?.now?.title !== was) caption(); } else try { await tv.tune(); trouble = ''; } catch { if (!tv.on() && on === 'tv') trouble = 'No signal. The picture house is not answering just now.'; } draw(); }
  function power(yes) { powered = yes; room.state.wanted = yes ? 1 : 0; if (on === 'games') { room.power(yes && !!inserted); if (yes && inserted) boot(inserted); else play.stop(); } draw(); }

  // ---- Cartridges
  // The blank one, first on the shelf, asks for a ROM file of your own. It is not a game, so no search or lucky pick finds it
  const BLANK = { id: 'blank', name: 'Load your own ROM', own: true, blank: true };
  function take(id) { if (id === BLANK.id) { if (!shelf) return browse(); $('own').querySelector('input').click(); return; } if (S.isDrawer(id)) return openDrawer(id); const c = carts.find((x) => x.id === id); if (!c) return; if (c === inserted) { shelf = false; if (on !== 'games') turn('games', true); else go('tv'); return; } if (held && held !== c) room.send(held.id, 'shelf'); held = c; shelf = true; shut(); room.point(null); room.made(c); look('shelf'); reveal(id); room.send(id, 'held'); draw(); $('do').querySelector('button')?.focus({ preventScroll: true }); }
  function putBack() { room.send(held.id, 'shelf'); held = null; draw(); filter(); }
  function eject() { const { id } = inserted; play.stop(); room.power(false); room.send(id, 'shelf'); room.booklet(null); inserted = null; trouble = ''; browse(false); reveal(id); }
  async function plug(c) {
    wake(); if (held && held !== c) room.send(held.id, 'shelf'); held = null; shelf = false; if (inserted && inserted !== c) room.send(inserted.id, 'shelf'); if (on === 'tv') tv.hush(); if (along) radioOn(); else radio.stop(); play.stop(); shut(); room.booklet(null); on = 'games'; room.state.on = 'games'; room.state.channel = 3; document.querySelector('input[value=games]').checked = true; room.state.wanted = 0; room.power(false); inserted = c; mix(); powered = true; starting = true; trouble = ''; room.send(c.id, 'slot'); go('console'); if (!c.own) history.replaceState(null, '', '#play/' + c.id); stage.focus({ preventScroll: true });
    await Promise.all([fetchRom(c).catch(() => {}), new Promise((r) => setTimeout(r, 1650))]); if (inserted !== c || on !== 'games') return; room.power(true); room.booklet(c); room.state.wanted = 1; room.state.snow = 1.3; await boot(c); if (inserted === c && on === 'games' && !shelf) { await new Promise((r) => setTimeout(r, 500)); if (inserted === c && on === 'games' && !shelf) go('tv'); }
  }
  async function fetchRom(c) { if (c.bytes) return c.bytes; const r = await fetch(c.rom); if (!r.ok) throw new Error(`${c.rom} ${r.status}`); return (c.bytes = new Uint8Array(await r.arrayBuffer())); }
  async function boot(c) { starting = true; trouble = ''; draw(); try { const b = await fetchRom(c); if (inserted !== c) return; await play.start(b, c.type, volume * 0.7, sw, standard, !c.own, c.id !== 'pick-and-mix'); if (on !== 'games') play.pause(); } catch (e) { console.warn(c.id, e); if (inserted === c) trouble = c.own ? 'The console could not run this file. Is it an Atari 2600 ROM?' : 'This cartridge would not start here. Try the game’s page.'; } if (inserted === c) starting = false; draw(); }
  // ---- The shelves. `layout` says what is where (shelves.js), and `at` which shelf is in view, and which drawer is open.
  let layout = null, games = [], at = { shelf: S.FIRST, drawer: null }, frozen = false, opened = () => {}; const ready = new Promise((r) => (opened = r)), HERE = 'They are kept in this browser, on this device, and go if you clear its data. To be safe, save your shelves to a file: Tidy, then Save shelves.';
  const thing = (id) => (id === BLANK.id ? BLANK : S.isDrawer(id) ? { id, drawer: true, name: layout.drawers[id].name, count: layout.drawers[id].items.length } : carts.find((c) => c.id === id));
  function lay() {
    if (!layout) return; if (!S.shelfOf(layout, at.shelf)) at = { shelf: layout.shelves[0].id, drawer: null }; if (at.drawer && S.where(layout, at.drawer)?.shelf !== at.shelf) at = { ...at, drawer: null };
    const s = S.shelfOf(layout, at.shelf); room.arrange({ name: s.name, items: [BLANK, ...s.items.map(thing)], drawer: at.drawer ? { ...thing(at.drawer), items: layout.drawers[at.drawer].items.map(thing) } : null, many: layout.shelves.length }); filter(); if (panel === 'tidy') fill();
  }
  function see(where) { at = where; room.point(null); $('note').textContent = ''; lay(); $('names').scrollLeft = 0; }
  function reveal(id) { const w = layout && S.where(layout, id); if (w && (w.shelf !== at.shelf || w.drawer !== at.drawer)) see(w); }
  function openDrawer(id) { const w = layout && S.where(layout, id); if (!w) return; if (held) { room.send(held.id, 'shelf'); held = null; } if (!shelf) browse(false); see(at.drawer === id ? w : { shelf: w.shelf, drawer: id }); draw(); } function shutDrawer() { if (at.drawer) see({ shelf: at.shelf, drawer: null }); }
  function stepShelf(by) { if (!layout) return; if (held) putBack(); const i = layout.shelves.findIndex((x) => x.id === at.shelf), n = layout.shelves.length; if (!shelf) browse(false); see({ shelf: layout.shelves[(i + by + n) % n].id, drawer: null }); }
  const REFUSED = 'This browser would not keep that, so it will be gone when you close the page. Save your shelves to a file: Tidy, then Save shelves.', note = (t) => ($('note').textContent = t);
  async function save() { if (frozen) return; try { await store.saveLayout(layout); } catch (e) { console.warn('keep', e); note(REFUSED); } }
  const mineToo = ({ id, name, bytes }) => ({ id, name, bytes, line: 'Your own cartridge. It is kept in this browser, and sent nowhere.', own: true, genre: [], players: '12', tags: '' }), owned = () => carts.filter((c) => c.own);
  const tried = (p) => p.then(() => true, () => false);
  // Files from your computer: ROMs, or shelves you saved
  async function mine(files) {
    files = [...files]; if (!files.length) return; await ready; const saved = files.find((f) => /\.json$/i.test(f.name)); if (saved) return restore(saved);
    const to = S.target(layout, at), got = [], wait = []; let bad = 0, fresh = 0;
    for (const f of files) { if (!S.okSize(f.size)) { bad++; continue; } const bytes = new Uint8Array(await f.arrayBuffer()), id = await S.idOf(bytes); let c = carts.find((x) => x.id === id); if (!c) { c = mineToo({ id, name: S.nameOf(f.name), bytes }); carts.push(c); wait.push(tried(store.saveRom(c))); fresh++; } if (!S.where(layout, id)) S.add(layout, id, to); if (!got.includes(c)) got.push(c); }
    const size = 'An Atari 2600 ROM is 1K to 1024K.'; if (!got.length) { browse(false); return note(`${bad === 1 ? 'That is not a cartridge.' : 'Those are not cartridges.'} ${size}`); }
    if (fresh) store.hold(); const kept = (await Promise.all(wait)).every(Boolean); lay(); save(); if (got.length === 1 && !bad) { reveal(got[0].id); shut(); return plug(got[0]); }
    if (held) putBack(); browse(false); reveal(got[0].id); note(`${got.length === 1 ? '1 cartridge is' : got.length + ' cartridges are'} on ${S.shelfOf(layout, S.where(layout, got[0].id).shelf).name}${new Set(got.map((c) => S.where(layout, c.id).shelf)).size > 1 ? ' and the shelves after it' : ''}${bad ? `, and ${bad} could not be used. ${size}` : '.'} ${kept ? HERE : REFUSED}`);
  }
  async function restore(file) {
    let f; try { f = await S.unpack(await file.text()); } catch { browse(false); return note('That file does not hold saved shelves.'); }
    const wait = []; for (const x of f.roms) { const c = carts.find((k) => k.id === x.id); if (c) c.name = x.name; else carts.push(mineToo(x)); wait.push(tried(store.saveRom(x))); } if (wait.length) store.hold();
    layout = S.settle(f.layout, games, owned().map((c) => c.id)); const kept = (await Promise.all(wait)).every(Boolean); if (held) putBack(); browse(false); see({ shelf: layout.shelves[0].id, drawer: null }); save(); note(kept ? `Your shelves are back: ${layout.shelves.length} of them${f.roms.length ? `, with ${f.roms.length} of your own ROMs` : ''}.` : REFUSED);
  }
  function download() { const a = make('a', '', { href: URL.createObjectURL(new Blob([S.pack(layout, owned())], { type: 'application/json' })), download: `switchbox-shelves-${new Date().toLocaleDateString('sv')}.json` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }

  // ---- Tidy: names, moving, hiding, and the file
  const ticked = new Set(); let sure = '', naming = '';
  function tidyUp(id) { if (!shelf) browse(false); if (held) putBack(); ticked.clear(); naming = ''; if (id) { reveal(id); ticked.add(id); if (S.isOwn(id)) naming = id; } if (panel !== 'tidy') toggle('tidy'); else fill(); }
  const change = (act) => { act(); sure = ''; lay(); save(); }, tag2 = (e, k) => { e.dataset.f = k; return e; }, act = (k, text, f) => tag2(button(text, f), k);
  const twice = (k, text, ask, f) => act(k, sure === k ? ask : text, () => { if (sure === k) f(); else { sure = k; fill(); } });
  const field = (k, text, value, done) => { const i = tag2(make('input', '', { type: 'text', value, maxLength: 40 }), k); i.onchange = () => done(i.value); i.onkeydown = (e) => { if (e.key === 'Enter') i.blur(); }; return make('label', '', { className: 'field' }, make('span', text), i); };
  const picker = (k, text, options, value) => { const e = tag2(make('select', '', {}, ...options.map(([v, t]) => make('option', t, { value: v, selected: v === value }))), k); return [make('label', '', { className: 'field' }, make('span', text), e), e]; };
  function tidy() {
    const l = layout, box = S.inside(l, at), inDrawer = !!at.drawer, me = at.drawer ?? at.shelf, kind = inDrawer ? 'drawer' : 'shelf', places = l.shelves.flatMap((s) => [[s.id, s.name], ...s.items.filter(S.isDrawer).map((d) => [d, `${s.name}: ${l.drawers[d].name} drawer`])]); for (const t of ticked) if (!box.items.includes(t)) ticked.delete(t);
    const [looking, look2] = picker('look', 'Looking at', places, me); look2.onchange = () => see(S.isDrawer(look2.value) ? { shelf: S.where(l, look2.value).shelf, drawer: look2.value } : { shelf: look2.value, drawer: null });
    const row = (id) => { const c = thing(id), i = tag2(make('input', '', { type: 'checkbox', checked: ticked.has(id), onchange: () => { i.checked ? ticked.add(id) : ticked.delete(id); sure = ''; fill(); } }), 'tick ' + id); if (naming === id) return make('li', '', {}, field('name ' + id, 'New name', c.name, (v) => { naming = ''; const n = v.trim().slice(0, 40); if (n && n !== c.name) { c.name = n; store.saveRom(c).catch(() => note(REFUSED)); } lay(); fill(); })); return make('li', '', {}, make('label', '', {}, i, make('span', c.name + (c.drawer ? ` (drawer, ${c.count})` : ''))), ...(c.own ? [act('rename ' + id, 'Rename', () => { naming = id; fill(); $('panel').querySelector(`[data-f="name ${id}"]`)?.select(); })] : [])); };
    const some = [...ticked], roms = some.filter(S.isOwn), any = some.length > 0, every = tag2(make('input', '', { type: 'checkbox', checked: any && some.length === box.items.length, onchange: () => { every.checked ? box.items.forEach((i) => ticked.add(i)) : ticked.clear(); fill(); } }), 'all');
    const [moving, dest] = picker('dest', `Move ${any ? some.length : 'the ticked ones'} to`, [...places.filter(([id]) => id !== me && !ticked.has(id)).sort(([a], [b]) => S.isDrawer(a) - S.isDrawer(b)), ['+shelf', 'A new shelf'], ['+drawer', 'A new drawer on this shelf']]);
    const go2 = act('move', 'Move', () => { let left = 0; change(() => { const to = dest.value === '+shelf' ? S.addShelf(l).id : dest.value === '+drawer' ? S.newDrawer(l, S.shelfOf(l, at.shelf)) : dest.value; left = S.move(l, some, to); ticked.clear(); if (dest.value[0] === '+') at = S.isDrawer(to) ? { shelf: S.where(l, to).shelf, drawer: to } : { shelf: to, drawer: null }; }); if (left) note(`The drawer is full, so ${left} stayed where they were.`); });
    const inUse = inserted && roms.includes(inserted.id), gone = roms.filter((i) => i !== inserted?.id), kill = twice('delete', `Delete ${roms.length === 1 ? 'your ROM' : roms.length + ' of your ROMs'}`, 'Delete for good? Press again', () => { change(() => { for (const id of gone) { S.forget(l, id); carts = carts.filter((c) => c.id !== id); ticked.delete(id); store.dropRom(id).catch(() => {}); } }); for (const id of gone) room.forget(id); if (inUse) note(`${inserted.name} is in the console. Take it out first.`); });
    const hid = act('hide', 'Hide', () => change(() => { S.hide(l, some); ticked.clear(); })), front = act('front', 'Put first', () => change(() => S.toFront(l, some, at))); for (const b of [go2, hid, front, dest]) b.disabled = !any;
    const file = tag2(make('input', '', { type: 'file', accept: '.json,application/json', onchange: () => mine(file.files) }), 'load');
    return [looking, field('box name', `Name of this ${kind}`, box.name, (v) => change(() => S.rename(l, me, v))),
      make('p', '', { className: 'links' }, act('new shelf', 'Add a shelf', () => change(() => { at = { shelf: S.addShelf(l).id, drawer: null }; })), act('new drawer', 'Add a drawer', () => change(() => { S.newDrawer(l, S.shelfOf(l, at.shelf)); })), act('sort', 'Sort by name', () => change(() => S.sort(l, at, (i) => thing(i).name))), ...(inDrawer || l.shelves.length > 1 ? [twice('away', `Remove this ${kind}`, box.items.length ? (inDrawer ? 'Put its cartridges on the shelf? Press again' : 'Its cartridges go to the other shelves. Press again') : 'Remove it? Press again', () => change(() => S.remove(l, me, games)))] : [])),
      ...(box.items.length ? [make('ul', '', { className: 'ticks' }, make('li', '', {}, make('label', '', {}, every, make('b', 'All of them'))), ...box.items.map(row)), moving, make('p', '', { className: 'links' }, go2, front, hid, ...(roms.length ? [kill] : []))] : [make('p', `This ${kind} is empty.`)]),
      ...(l.hidden.length ? [make('h3', 'Hidden'), make('ul', '', { className: 'ticks' }, ...l.hidden.map((id) => make('li', '', {}, make('span', thing(id).name), act('show ' + id, 'Bring back', () => change(() => S.show(l, [id], games)))))), ...(l.hidden.length > 1 ? [make('p', '', { className: 'links' }, act('show all', 'Bring them all back', () => change(() => S.show(l, [...l.hidden], games))))] : [])] : []),
      make('h3', 'Keep a copy'), make('p', 'Your shelves and your own ROMs are kept in this browser, on this device. They are sent nowhere. If you clear the browser’s data they go, and some browsers clear away pages you have not visited for a while. Save shelves puts it all in one file, ROMs included, that you can load here or on another device.'),
      make('p', '', { className: 'links' }, act('save', 'Save shelves', download), make('label', 'Load shelves', { className: 'button file' }, file), twice('reset', 'Start again', 'Put it all back as it came? Press again', () => change(() => { layout = S.fresh(games, owned().map((c) => c.id)); at = { shelf: S.FIRST, drawer: null }; ticked.clear(); }))), make('p', 'Start again brings back every RetroVerse cartridge and removes the shelves and drawers you made. It keeps your ROMs, on Your cartridges.', { className: 'note' })];
  }

  // ---- Finding one
  const has = (c, ...w) => w.some((v) => c.genre.includes(v)), MOODS = [['Something quick', (c) => has(c, 'arcade')], ['Somewhere to go', (c) => has(c, 'adventure', 'open-world')], ['Something to build', (c) => has(c, 'building', 'management', 'strategy')], ['Something to work out', (c) => has(c, 'puzzle', 'lab', 'life')], ['Two players', (c) => /2/.test(c.players)], ['Sing along', (c) => has(c, 'music')]], chosen = new Set();
  function matches() { const words = $('find').value.toLowerCase().split(/\s+/).filter(Boolean); const named = (c) => words.length > 0 && words.every((w) => c.name.toLowerCase().includes(w)); return S.all(layout).map(thing).filter((c) => { const t = `${c.name} ${c.line} ${c.tags} ${c.genre.join(' ')}`.toLowerCase(), kinds = [...chosen].filter((i) => i !== 4); return words.every((w) => t.includes(w)) && (!kinds.length || kinds.some((i) => MOODS[i][1](c))) && (!chosen.has(4) || MOODS[4][1](c)); }).sort((a, b) => named(b) - named(a)); }
  // With nothing asked for, the list is what is in view. A search looks on every shelf and in every drawer.
  const asked = () => !!$('find').value.trim() || chosen.size > 0, within = () => S.inside(layout, at).items.map(thing), pool = () => (asked() ? matches() : within().filter((c) => !c.drawer)), spot = (id) => { const w = S.where(layout, id); return w?.drawer && w.drawer !== at.drawer ? w.drawer : id; };
  function filter() {
    if (!layout) return; const m = asked() ? matches() : null; room.show(m && shelf ? new Set([BLANK.id, ...m.flatMap((c) => [c.id, spot(c.id)])]) : null); $('lucky').disabled = !pool().length;
    $('tabs').replaceChildren(...layout.shelves.map((s) => { const n = m?.filter((c) => S.where(layout, c.id).shelf === s.id).length, b = button(s.name + (m ? ` (${n})` : ''), () => see({ shelf: s.id, drawer: null })); b.setAttribute('aria-pressed', s.id === at.shelf); return b; }));
    const go1 = (c) => { const b = button(c.drawer ? `${c.name} drawer (${c.count})` : at.drawer && !m ? c.short ?? c.name : c.name, () => take(c.id)); b.onpointerenter = b.onfocus = () => room.point(spot(c.id)); b.onpointerleave = b.onblur = () => room.point(null); const li = make('li', '', {}, b); li.dataset.id = c.id; return li; };
    $('names').replaceChildren(...(m ? m.map(go1) : [...(at.drawer ? [make('li', '', {}, button('Close the drawer', shutDrawer))] : [go1(BLANK)]), ...within().map(go1)])); $('names').dataset.none = m && !m.length ? 'Nothing on your shelves matches that.' : '';
  }
  $('moods').append(...MOODS.map(([name], i) => { const b = button(name, () => { chosen.has(i) ? chosen.delete(i) : chosen.add(i); b.setAttribute('aria-pressed', chosen.has(i)); filter(); }); b.setAttribute('aria-pressed', 'false'); return b; }));
  $('lucky').disabled = true; let last = null; $('lucky').onclick = async () => { const m = pool().filter((c) => c !== last && c !== inserted), from = m.length ? m : pool(), it = from[Math.floor(Math.random() * from.length)]; if (!it) return; last = it; $('lucky').disabled = true; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (let i = 0; i < 9; i++) { room.point(spot(from[Math.floor(Math.random() * from.length)].id)); await new Promise((r) => setTimeout(r, 60 + i * 14)); if (!shelf || held) break; } $('lucky').disabled = false; if (shelf && !held) take(it.id); };
  $('find').oninput = filter; $('finder').onsubmit = (e) => { e.preventDefault(); const m = layout && asked() ? matches() : []; if (m.length) take(m[0].id); }; const pick = $('own').querySelector('input'); pick.onchange = () => { mine(pick.files); pick.value = ''; }; $('tidy').onclick = () => (panel === 'tidy' ? shut() : tidyUp());
  addEventListener('dragover', (e) => { e.preventDefault(); document.body.classList.add('drop'); }); addEventListener('dragleave', (e) => { if (!e.relatedTarget) document.body.classList.remove('drop'); }); addEventListener('drop', (e) => { e.preventDefault(); document.body.classList.remove('drop'); mine(e.dataTransfer.files); });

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
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (panel) shut(); else if (held) putBack(); else if (shelf && at.drawer) shutDrawer(); else if (shelf) leave(); else if (full) home(); else go('couch'); return; } if (full && on === 'radio' && ['ArrowRight', 'ArrowLeft', 'Space'].includes(e.code) && e.target.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat) lights?.next(e.code === 'ArrowLeft' ? -1 : 1); return; } if (e.code === 'KeyF' && !shelf && !e.metaKey && !e.ctrlKey && !e.altKey && [stage, document.body].includes(document.activeElement)) return full ? home() : fill1(); if (e.code === 'KeyH' && !full && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey && [stage, document.body].includes(document.activeElement)) return fold(!bare); if (e.code === 'KeyR' && on !== 'radio' && !shelf && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey && [stage, document.body].includes(document.activeElement)) return keepOn(!along); if (on !== 'radio' && /^Digit[2-9]$/.test(e.code) && [stage, document.body].includes(document.activeElement) && !shelf && !e.metaKey && !e.ctrlKey && !e.altKey) return channel(Math.max(3, +e.code[5])); if (!canPlay() || e.metaKey || e.ctrlKey || e.altKey) return; const f = { F1: 'select', F2: 'reset' }[e.code]; if (f || KEYS[e.code]) e.preventDefault(); if (e.repeat) return; if (f) { flip(f, true); press(f, true); } else if (KEYS[e.code]) push(KEYS[e.code], true); });
  addEventListener('keyup', (e) => { const f = { F1: 'select', F2: 'reset' }[e.code]; if (f) { press(f, false); flip(f, false); } else if (dirs[KEYS[e.code]]) push(KEYS[e.code], false); }); addEventListener('blur', () => { for (const k in dirs) if (dirs[k]) push(k, false); });
  const pad = $('pad'), thumbs = new Map(), under = (e) => document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-key]')?.dataset.key; const thumb = (e, k) => { const was = thumbs.get(e.pointerId); if (was === k) return; if (was) push(was, false); if (k) { thumbs.set(e.pointerId, k); push(k, true); } else thumbs.delete(e.pointerId); };
  pad.addEventListener('pointerdown', (e) => { e.preventDefault(); e.target.releasePointerCapture?.(e.pointerId); thumb(e, under(e)); }); pad.addEventListener('pointermove', (e) => { if (thumbs.has(e.pointerId)) { const k = under(e); if (k) thumb(e, k); } }); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => thumbs.has(e.pointerId) && thumb(e, null)); pad.addEventListener('contextmenu', (e) => e.preventDefault());

  // ---- The panel: the guide, the station, and about
  function shut() { if (!panel) return; if (paused) play.resume(); paused = false; if (panel === 'trailer' || panel === 'tune') { $('panel-body').querySelector('video, audio')?.pause(); $('panel-body').replaceChildren(); } panel = null; mix(); room.side(0); $('panel').className = ''; $('panel').hidden = true; draw(); }
  const sheetRows = () => Math.ceil(games.length / 6); let papers = null, paused = false, shownInfo = ''; const reading = (n) => n === 'paper' || n === 'magazine', wide = (n) => reading(n) || n === 'trailer', words2 = new Map(), docked = (n) => innerWidth > 1000 && !wide(n), current = () => held ?? inserted;
  const subject = () => (on === 'radio' || panel === 'song' ? 'song:' + radio.news?.now?.title : tv.isCard() ? 'card' : 'film:' + tv.on()?.film.id);
  function toggle(name) { if (panel === name) return shut(); if (panel) shut(); if (name === 'info' && on === 'games') name = current()?.manual ? 'manual' : 'controls'; panel = name; if (name === 'tv' && !tv.on()) tune('tv').then(() => panel === 'tv' && fill()); $('panel').className = wide(name) ? 'read ' + name : name === 'song' ? 'info' : name; room.side(docked(name) ? (name === 'manual' ? 560 : 430) : 0); if (!docked(name) && on === 'games' && inserted && powered) { paused = true; play.pause(); } $('panel').hidden = false; fill(); if (docked(name) && on === 'games' && inserted && !shelf && name === 'controls') stage.focus({ preventScroll: true }); else $('panel-name').focus({ preventScroll: true }); $('panel').scrollTop = 0; draw(); }
  const row = (time, title, about, links = [], cls = '') => make('li', '', { className: cls }, make('time', time), make('div', '', {}, make('b', title), ...(about ? [make('p', about)] : []), ...(links.length ? [make('p', '', { className: 'links' }, ...links)] : [])));
  function fill() {
    const b = $('panel-body'), title = (t) => ($('panel-name').textContent = t);
    if (reading(panel)) print(panel, b, title);
    if (panel === 'picture') { title('Picture'); b.replaceChildren(...picture()); }
    if (panel === 'info' || panel === 'song') about(b, title);
    if (panel === 'manual') { const c = current(); if (!c?.manual) return shut(); title(c.name); const f = make('iframe', '', { src: c.manual, title: `${c.name}: the manual`, sandbox: 'allow-popups' + (c.manual.startsWith('https:') ? ' allow-scripts allow-same-origin' : '') }); b.replaceChildren(f); }
    if (panel === 'controls') { const c = current(); title('Controls'); b.replaceChildren(...board(c)); }
    if (panel === 'tidy') { title('Tidy the shelves'); const f = document.activeElement?.dataset?.f; b.replaceChildren(...tidy()); if (f) [...b.querySelectorAll('[data-f]')].find((e) => e.dataset.f === f)?.focus({ preventScroll: true }); }
    if (panel === 'trailer') { title('The trailer'); watch(b); mix(); }
    if (panel === 'tune') { title('One at a Time'); sing(b); mix(); }
    if (panel === 'help') { title('About Switchbox'); b.replaceChildren($('help-text').content.cloneNode(true)); }
    if (panel === 'tv') { title('TV guide'); let show = ''; const chans = make('ul', '', { className: 'chans' }, ...tv.CHANNELS.map((c) => { const b = button('', () => channel(c.n)); b.append(make('b', c.label ?? String(c.n)), make('span', c.name)); b.setAttribute('aria-pressed', c.n === room.state.channel && on !== 'radio'); return make('li', '', {}, b, make('p', c.look ? tv.describe(c.look) : 'The console. Put a cartridge in and play.')); })); const rows = tv.guide().flatMap((x, i) => { const head = x.show !== show ? [make('li', x.show, { className: 'show' })] : []; show = x.show; return [...head, row(i ? clock(x.starts) : 'Now', tv.full(x.film), x.film.by ?? '', safe(x.film.page) ? [link('Watch the original', x.film.page)] : [], i ? '' : 'live')]; }); const none = !rows.length && [make('p', trouble || 'Fetching the programme…')]; const channels = [make('h3', 'Channels'), make('p', 'Channels 4 to 7 show the same film at the same moment, on four different screens. An ordinary cartridge can show the first two, and the others need special hardware. Channel 8 is a test card. Channel 9 is the original film, at that same moment.'), chans]; b.replaceChildren(make('h3', 'What’s on'), make('p', 'Switchbox TV, showing The All-Day Picture House. Times are yours.'), ...(none || [make('ol', '', { className: 'list' }, ...rows)]), ...channels, make('p', '', {}, link('The whole programme, and four ways to see it', tv.HOUSE))); }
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
      ...(c?.keys?.length ? [make('h3', c.name), make('dl', '', { className: 'does' }, ...c.keys.flatMap(([k, v]) => [make('dt', k), make('dd', v)]))] : []), ...(c?.id === 'spell-caster' ? [make('p', 'You can also speak your spells, on the game’s own page.')] : []), make('p', '', { className: 'links' }, ...(c?.manual ? [button('Read the manual', () => toggle('manual'))] : []), ...(c?.page ? [link(c.go ?? 'The game’s page', c.page)] : []))];
  }
  // The back story: of the film from the picture house's guide, and of the song from its page of lyrics
  async function about(b, title) {
    shownInfo = subject(); const key = shownInfo, film1 = on === 'tv' && panel !== 'song', still = () => (panel === 'info' || panel === 'song') && shownInfo === key;
    if (film1 && tv.isCard()) {
      title('Test card'); const part = (h, t) => [make('h3', h), make('p', t)];
      return b.replaceChildren(make('p', 'Television stations showed a card like this when there was nothing on, so that people could set up their televisions. This one is a real Atari 2600 cartridge. The console has no memory for a picture, so it draws every line as the beam goes past.'),
        ...part('The colour bars and the greys', 'The background, changed as the beam crosses. From the left: white, yellow, cyan, green, magenta, red, blue and black. Below them are all eight of the console’s greys, black included.'),
        ...part('The grid and the edge blocks', 'The playfield, 40 blocks across. The grid shows whether the picture is straight, and the edges whether any of it is lost.'), ...part('The circle', 'The two missiles, one for each side, moved a little on every line. If it looks like an egg, the picture is stretched.'), ...part('The centre line', 'The ball.'),
        ...part('The name and the stripes', 'The two players, each shown three times and changed in the middle of the line. A poor television runs the finest stripes together.'), ...part('The tone', 'About 1,000 beats a second. On the cartridge, the fire button turns it on and off.'),
        make('p', '', { className: 'links' }, make('a', 'Download the cartridge', { href: 'testcard.bin', download: 'switchbox-test-card.bin' }), link('How it is made', 'https://github.com/retroverse-studios/switchbox/tree/main/testcard')));
    }
    if (film1) {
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
    const foot = (s) => { const c = cart(s.cart); return make('p', '', { className: 'links' }, ...(c ? [button(`Play ${c.name}`, () => take(c.id))] : []), ...(safe(s.link) ? [link(s.go, s.link)] : c?.page ? [link(c.go ?? 'The game’s page', c.page)] : [])); };
    const story = (s, i) => { const c = cart(s.cart), pic = c && make('div', '', { className: 'pic' }); if (pic) pic.style.backgroundPosition = `${(c.at % 6) * 20}% ${(Math.floor(c.at / 6) * 100) / Math.max(1, sheetRows() - 1)}%`; if (pic) pic.style.backgroundSize = `600% ${sheetRows() * 100}%`; return make('article', '', { className: i ? '' : 'lead' }, make('p', s.kind, { className: 'kind' }), make('h3', s.title), ...(s.by ? [make('p', s.by, { className: 'by' })] : []), ...(pic ? [pic] : []), ...s.text.map((t) => make('p', t)), foot(s)); };
    const ad = (s) => make('aside', '', { className: 'ad' }, make('h3', s.title), make('p', s.text), foot(s)); const items = p.stories.map(story); (p.ads ?? []).forEach((s, i) => items.splice(2 + i * 2 + i, 0, ad(s)));
    b.replaceChildren(make('p', [p.line, p.issue, p.price].filter(Boolean).join('  ·  '), { className: 'mast' }), make('div', '', { className: 'pages' }, ...items), make('p', p.small, { className: 'small' }));
  }
  function watch(b) {
    const v = make('video', '', { controls: true, playsInline: true, poster: 'trailer/switchbox.jpg', src: 'trailer/switchbox.mp4', volume, onended: shut }); v.append(make('track', '', { kind: 'captions', src: 'trailer/switchbox.vtt', srclang: 'en', label: 'English' }));
    const all = make('a', 'All the trailers', { href: 'https://2600.retroverse.studio/trailers.html', target: '_blank', rel: 'noopener' }); b.replaceChildren(v, make('p', 'The room was recorded in this page. The song is Pole Ten, by Third Voice. The song, the music and the voice were made with generative AI models. ', { className: 'small' }, all)); v.play().catch(() => {});
  }
  // The room's own song, by Third Voice
  function sing(b) {
    const a = make('audio', '', { controls: true, src: 'song/one-at-a-time.mp3', volume, onended: shut }), out2 = (text, href) => make('a', text, { href, target: '_blank', rel: 'noopener' });
    b.replaceChildren(make('p', 'The room’s own song: the radio, the television and the console, one at a time.'), a, make('p', '', { className: 'links' }, make('a', 'Download the MP3', { href: 'song/one-at-a-time.mp3', download: '' }), out2('The words', 'https://third-voice.retroverse.studio/lyrics-switchbox.html'), out2('More songs', 'https://third-voice.retroverse.studio/workshop.html')), make('p', 'The words, the music and the singing were made with generative AI models. It is free to share, under CC BY-NC-SA 4.0.', { className: 'note' })); a.play().catch(() => {});
  }
  for (const k of ['paper', 'magazine', 'trailer', 'tune']) $(k).onclick = () => toggle(k); $('help').onclick = () => toggle('help'); $('panel').querySelector('.shut').onclick = shut;

  // ---- Clicks in the room
  room.act((act, down) => {
    const [kind, id] = act.split(':'); if (kind === 'switch') return flip(id, down); if (kind === 'joy') return push(id, down); if (kind === 'read') return toggle(id); if (kind === 'manual') return toggle(inserted?.manual ? 'manual' : 'controls'); if (kind === 'curtains') { room.state.shut = !room.state.shut; return; } if (kind === 'info') { if (id === 'radio' && on !== 'radio' && along) return toggle('song'); if (id === 'radio' && on !== 'radio') turn('radio', true); else if (id === 'tv' && on === 'radio') turn('tv', true); return toggle('info'); } if (kind === 'cart') { if (held?.id === id) return held.warn ? $('do').querySelector('button')?.focus() : plug(held); return take(id);   // two quick clicks must not skip a warning
      } if (kind === 'shelf') return stepShelf(+id); if (kind === 'closed') return shutDrawer(); if (shelf) return leave(); if (kind === 'turn') return turn(id, true); if (kind === 'channel') return step(1); if (kind === 'tune') return channel(+id); if (kind === 'guide') return toggle('tv'); if (kind === 'lamp') { room.state.night = !room.state.night; return; } if (kind === 'louder') { wake(); const up = (v) => (v > 0.95 ? 0 : Math.min(1, v + 0.2)); if (on === 'radio') setAir(up(airVolume)); else setVolume(up(volume)); return; }
    if (kind === 'radio') return on === 'radio' ? go(room.view === 'radio' ? 'couch' : 'radio') : turn('radio', true); if (kind === 'screen') { if (on === 'radio') return turn('tv', true); if (full) return; if (room.view === 'tv') return on === 'games' && inserted ? undefined : go('couch'); return go('tv'); } if (kind === 'console') { if (on === 'games' && inserted) return go(room.view === 'console' ? 'tv' : 'console'); return turn('games', true); }
  });
  room.over((hit, x, y) => { const t = $('tip'), kind = hit?.act.split(':')[0], words = !hit ? '' : kind === 'screen' ? (on === 'radio' ? 'Turn the television on' : room.view === 'tv' ? 'Sit back' : 'Move closer') : kind === 'curtains' ? (room.state.shut ? 'Open the curtains' : 'Close the curtains') : hit.name; t.textContent = words; t.classList.toggle('up', !!words && !(kind === 'screen' && ['tv', 'full'].includes(room.view))); if (words) t.style.transform = `translate(${Math.min(x + 14, innerWidth - t.offsetWidth - 10)}px, ${y + 18}px)`; });
  stage.addEventListener('pointerdown', () => $('tip').classList.remove('up'));
  function setVolume(v) { volume = v; $('volume').querySelector('input').value = Math.round(v * 100); mix(); } $('volume').querySelector('input').oninput = (e) => { wake(); setVolume(e.target.value / 100); };
  function setAir(v) { airVolume = v; $('air').querySelector('input').value = Math.round(v * 100); mix(); } $('air').querySelector('input').oninput = (e) => { wake(); setAir(e.target.value / 100); };
  for (const i of document.querySelectorAll('input[name=on]')) i.addEventListener('change', () => turn(i.value, true)); for (const e of ['playing', 'pause', 'error', 'waiting']) radio.air.addEventListener(e, draw);

  // ---- The glass and the dial, painted for every picture
  const words = (a, b) => { g.fillStyle = '#11235e'; g.fillRect(0, 0, 640, 480); g.textAlign = 'center'; g.fillStyle = '#f3e6c8'; g.font = '800 46px "Avenir Next Condensed", Arial, sans-serif'; g.fillText(a, 320, 230, 560); g.font = '600 27px "Avenir Next Condensed", Arial, sans-serif'; g.fillText(b, 320, 282, 560); };
  // A cartridge that shows half of each picture at a time flickers. For one marked `smooth` the glass keeps some of the pictures before, so the halves run together.
  const slow = document.createElement('canvas'), mixed = slow.getContext('2d'); slow.width = 640; slow.height = 480; let soft = null;
  function smooth(c) { if (soft !== c) { soft = c; mixed.globalAlpha = 1; mixed.fillStyle = '#000'; mixed.fillRect(0, 0, 640, 480); } mixed.globalAlpha = 0.15; mixed.drawImage(play.screen, 0, 0, 640, 480); g.drawImage(slow, 0, 0); }
  let ticks = 0; room.every((dt) => {
    room.state.play = radio.playing(); room.state.sound = radio.loudness(); radio.paint(d, 512, 192, dt, on === 'radio' || airing());
    if (on === 'tv') { if (!tv.paint(g, 640, 480)) words('SWITCHBOX TV', trouble ? 'NO SIGNAL' : 'WARMING UP'); const age = performance.now() - tag; if (age < 4200) { g.globalAlpha = Math.min(1, (4200 - age) / 500); g.textAlign = 'left'; g.font = '800 34px Menlo, monospace'; g.fillStyle = '#000'; const sign = `${film().n}  ${film().name.toUpperCase()}`; g.fillText(sign, 43, 65); g.fillStyle = '#6dff7c'; g.fillText(sign, 40, 62); g.globalAlpha = 1; } }
    else if (on === 'games') { if (inserted && play.isRunning() && !starting) { g.imageSmoothingEnabled = true; if (inserted.smooth) smooth(inserted); else g.drawImage(play.screen, 0, 0, 640, 480); } else if (inserted) words(inserted.name.toUpperCase(), trouble ? 'WILL NOT START' : 'LOADING'); else words('NO CARTRIDGE', 'TAKE ONE OFF THE SHELF'); }
    if ((ticks += dt) > 0.5) { ticks = 0; draw(); }
  });
  setInterval(() => { if (on === 'radio' || along) tune('radio'); if (panel === 'tv') fill(); }, 10000); setInterval(() => { if (on === 'tv') tune('tv'); }, 60000);
  document.addEventListener('visibilitychange', () => { if (on === 'games' && inserted && powered) document.hidden ? play.pause() : play.resume(); });
  new ResizeObserver(() => { room.foot($('bar').offsetHeight); document.body.style.setProperty('--foot', $('bar').offsetHeight + 'px'); }).observe($('bar')); window.switchbox = { room, play, get lights() { return lights; }, state: () => ({ at, layout, on, view: room.view, inserted: inserted?.id, held: held?.id, starting, trouble, loud, full, bare, along, airVolume, gains: out && { tv: out.tv.gain.value, radio: out.radio.gain.value }, lights: lights?.state(), standard, powered, volume, shelf, sound: radio.loudness(), radio: radio.playing() }) };

  // ---- Come in
  const want = location.hash.slice(1).replace('tv/moviecart', 'tv/fine-cells'), [first, id] = want.split('/'); if (first === 'tv' && id && tv.CHANNELS.some((c) => c.look === id)) tv.setLook(id); mix(); turn(['radio', 'games'].includes(first) ? first : 'tv', false);
  room.arrange({ name: 'RetroVerse', items: [BLANK], many: 1 });
  Promise.all([fetch('games.json').then((r) => r.json()).catch((e) => { console.warn(e); frozen = true; return []; }), store.load()]).then(([all, kept]) => {
    games = all.map((c, n) => ({ ...c, at: n })); carts = [...games, ...kept.roms.map(mineToo)]; const own = owned().map((c) => c.id); layout = kept.layout && !frozen ? S.settle(kept.layout, games, own) : S.fresh(games, own); opened(); lay(); if (frozen) { note('The shelf would not load. Your own cartridges are here.'); return; }
    const sheet = new Image(); sheet.onload = () => room.dress(sheet); sheet.src = 'labels.jpg?' + [...all.map((c) => c.id).join()].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);   // a new list asks for its own sheet, never one the browser kept
    if (first === 'play' && games.some((c) => c.id === id)) take(id);
  });
}
