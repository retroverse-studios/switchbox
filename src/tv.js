// Switchbox TV: the picture house's programme, by the picture house's own clock, painted on the glass.
import { SCREENS, SOUND_RATE, mixAt, seer, whatsOn } from './reel.js';
import { PALETTE } from './palette.js';
import { follower } from './follow.js';
import * as T from './trailers.js';
export const HOUSE = 'https://picture-house.retroverse.studio';
// The dial. The picture house's page gives the same numbers (`channel` in its programme.json). The console was on 2 or 3; the others show the same film at the same moment, each on a different screen.
export const CHANNELS = [{ n: 3, label: '2/3', name: 'Games' }, { n: 4, look: 'two-tone', name: 'Two-tone' }, { n: 5, look: 'four-own', name: 'Four-tone' }, { n: 6, look: 'fine-cells', name: 'Fine cells' }, { n: 7, look: 'fine-four', name: 'Fine cells, four tones' }, { n: 8, look: 'test-card', name: 'Test card' }, { n: 9, look: 'film', name: 'Original' }, { n: 10, label: '10', look: 'trailers', name: 'Coming Attractions' }];
// Channel 10 is not the picture house: it has a programme of its own, in trailers.js
export const isTrailers = () => LOOK === 'trailers', allTrailers = T.ALL; const trailer = () => T.showing(T.list(), now());
// The test card's picture is made by running its cartridge: see tools/testcard.mjs.
const card = new Image(); card.src = 'testcard.png'; export const isCard = () => LOOK === 'test-card';
// Channel 9 is the film itself, as ordinary video. Where the picture house has none, it shows Fine cells
const tape = follower(), filmed = (f) => LOOK === 'film' && !!f?.original, sharp = () => ours(LOOK === 'film' ? 'fine-cells' : LOOK); let loudness = 0;
// A picture house that has not caught up yet: a four-tone channel shows the screen it grew from, and Fine cells goes by its old name, MovieCart
const has = (l) => !house?.screens?.length || house.screens.some((x) => x.id === l), BEFORE = { 'four-own': 'two-tone', 'fine-four': 'fine-cells' }, ours = (l) => (has(l) ? l : BEFORE[l] ?? l), theirs = (l) => (l === 'fine-cells' && !has(l) ? 'moviecart' : l);
const follow = () => {
  // While a trailer's card is up, its film loads and waits at the start. Then it plays straight through
  if (isTrailers()) { const t = trailer(), at = t && t.at - T.CARD; if (!t) { tape.stop(); return false; } if (at < 0) { tape.ready(t.film.film); return false; } return tape.keep(t.film.film, at, loudness, true); }
  const o = on(); if (!o || !filmed(o.film)) { tape.stop(); return false; } return tape.keep(`${HOUSE}/originals/${o.film.id}.mp4?v=${version}`, (o.picture + (((now() % 86400000) / 1000) * house.rate) % 1) / house.rate, loudness); };
// Ordinary video brings its own sound. Everything else on the television needs the page's mixer
export const ownSound = () => isTrailers() || (LOOK === 'film' && filmed(on()?.film));
export const original = (watching, loud) => { loudness = loud; if (watching) follow(); else tape.stop(); };
let LOOK = 'two-tone'; export const setLook = (l) => { LOOK = l; }, look = () => LOOK, describe = (l) => (l === 'test-card') ? 'Colour bars, greys and a circle, for setting up your television. Drawn by an Atari 2600.' : l === 'trailers' ? 'Trailers for our games and tools, one after another, in a new order every time round.' : l === 'film' ? 'The film itself, as it was made, at the same moment as the other channels.' : house?.screens?.find((x) => x.id === theirs(ours(l)))?.about ?? '';
let running = ''; const CARD = 4, PART = 240, seen = seer(PALETTE);
let house = null, ahead = 0, playing = null, version = null, shown = '', image = null; const files = new Map(), film = document.createElement('canvas'), pen = film.getContext('2d'), waves = new Map();
export const now = () => Date.now() + ahead;
export async function tune() {
  if (isTrailers()) { await Promise.all([T.fetchList(), house ? 0 : tuneHouse().catch(() => {})]); return; } return tuneHouse();      // the trailers go by the picture house's clock too, and manage without it
}
async function tuneHouse() {
  const get = async (p) => { const r = await fetch(HOUSE + p, { cache: 'no-store' }); if (!r.ok) throw new Error(p + ' ' + r.status); return r.json(); }, a = Date.now(), n = await get('/now'), b = Date.now(); ahead = n.time - (a + b) / 2;
  if (version !== n.version) { const p = await get('/programme.json'); house = { ...p, zone: p.zone.hours }; version = n.version; waves.clear(); files.clear(); hush(); }
}
function get(path) {
  if (!files.has(path)) { const f = { data: null }; files.set(path, f); if (files.size > 10) files.delete(files.keys().next().value); fetch(HOUSE + path).then((r) => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then((b) => { f.data = new Uint8Array(b); }).catch(() => setTimeout(() => files.delete(path), 3000)); }
  return files.get(path).data;
}
const reel = (f, n) => get(`/reels/${theirs(sharp())}/${f.id}.reel?from=${n - (n % PART)}&v=${version}`), track = (f) => get(`/reels/sound/${f.id}.snd?v=${version}`);
export const full = (f) => f.title + (f.year && !f.guide ? `, ${f.year}` : '');
export function on() { if (isTrailers()) { const t = trailer(); return t && { ...t, show: 'Coming Attractions' }; } if (!house) return null; const o = whatsOn(house, now()), f = house.films[o.film]; return { film: f, next: house.films[o.next], picture: o.picture, left: (f.pictures - o.picture) / house.rate, show: house.sessions[o.session].name }; }
// The story of each film, which the picture house keeps. Asked for again when the programme changes
let told = null, toldFor = null; export async function stories() { if (!told || toldFor !== version) { const v = version, r = await fetch(HOUSE + '/stories.json', { cache: 'no-store' }); if (!r.ok) throw new Error('stories ' + r.status); told = await r.json(); toldFor = v; } return told; }
// The guide: what is on now, and what follows, with the times.
export function guide(many = 14) {
  if (isTrailers()) { const list = []; for (let t = trailer(); t && list.length < many; t = T.showing(T.list(), t.stops)) list.push({ film: t.film, starts: t.starts, stops: t.stops, show: 'Coming Attractions' }); return list; }
  if (!house) return []; const list = []; let ms = now();
  for (let i = 0; i < many * 3 && list.length < many; i++) { const o = whatsOn(house, ms), f = house.films[o.film], starts = ms - (o.picture / house.rate) * 1000, stops = Math.min(o.ends, starts + (f.pictures / house.rate) * 1000); if (!f.guide || !list.length) list.push({ film: f, starts, stops, show: house.sessions[o.session].name }); ms = stops + 40; } return list;
}
export function paint(ctx, w, h) {
  if (isCard()) { if (!card.complete || !card.naturalWidth) return false; ctx.imageSmoothingEnabled = false; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); ctx.drawImage(card, 0, h * 0.045, w, h * 0.91); return true; }
  if (isTrailers()) {
    const t = trailer(); if (!t) return false; T.warm(t.next); shown = ''; if (!follow()) { if (running !== t.film.id || tape.video.error) { running = ''; T.card(ctx, w, h, t, !!tape.video.error); } return true; } running = t.film.id;      // a film that stops to load keeps its last picture
    const v = tape.video, high = Math.min(h, (w * v.videoHeight) / v.videoWidth); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); ctx.imageSmoothingEnabled = true; ctx.drawImage(v, 0, (h - high) / 2, w, high); return true;      // widescreen, with a dark band above and below
  }
  const o = on(), s = SCREENS[sharp()]; if (!o) return false; if (filmed(o.film)) { if (!follow()) return false; ctx.imageSmoothingEnabled = true; ctx.drawImage(tape.video, 0, 0, w, h); shown = ''; return true; } const data = reel(o.film, o.picture), soon = o.picture + 8 * house.rate; if (soon < o.film.pictures) reel(o.film, soon); else reel(o.next, 0);
  const key = LOOK + o.film.id + ':' + o.picture; if (data && key !== shown) { shown = key; if (!image || film.width !== s.wide || film.height !== s.lines) { film.width = s.wide; film.height = s.lines; image = pen.createImageData(s.wide, s.lines); } for (let y = 0, i = 0; y < s.lines; y++) for (let x = 0; x < s.wide; x++, i += 4) { const c = seen(mixAt(s, data, (o.picture % PART) * s.size, x, y)); image.data[i] = c[0]; image.data[i + 1] = c[1]; image.data[i + 2] = c[2]; image.data[i + 3] = 255; } pen.putImageData(image, 0, 0); }
  if (!shown) return false; ctx.imageSmoothingEnabled = false; ctx.drawImage(film, 0, 0, w, h); return true;
}
export function hush() { if (playing) { playing.node.stop(); playing = null; } }
function waveOf(audio, f, bytes) {
  if (waves.has(f)) return waves.get(f); const n = Math.floor((f.pictures / house.rate - CARD) * SOUND_RATE), step = SOUND_RATE / audio.sampleRate, buffer = audio.createBuffer(1, Math.floor(n / step), audio.sampleRate), to = buffer.getChannelData(0);
  for (let i = 0; i < to.length; i++) { const k = Math.floor(i * step); to[i] = (((bytes[k >> 1] >> (k & 1 ? 0 : 4)) & 15) - 7.5) / 7.5; } if (waves.size > 3) waves.delete(waves.keys().next().value); waves.set(f, buffer); return buffer;
}
// Called often: keeps the sound with the picture.
export function listen(audio, out) {
  if (isTrailers() || !house || audio?.state !== 'running') return hush(); const o = whatsOn(house, now()), f = house.films[o.film], next = house.films[o.next]; if (filmed(f)) return hush(); if (next.sound) track(next);
  const at = (o.picture + (((now() % 86400000) / 1000) * house.rate) % 1) / house.rate - CARD; if (playing && (playing.film !== f || Math.abs(audio.currentTime - playing.from - at) > 0.12)) hush();
  const bytes = f.sound && track(f); if (playing || !bytes || at > f.pictures / house.rate - CARD - 0.1) return;
  const node = audio.createBufferSource(); node.buffer = waveOf(audio, f, bytes); node.connect(out); node.start(audio.currentTime + Math.max(0, -at), Math.max(0, at)); playing = { film: f, from: audio.currentTime - at, node };
}
