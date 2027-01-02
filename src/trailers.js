// Channel 10, Coming Attractions: the trailers for our games, one after another, in a new order every time round.
// The order comes from the clock, so everyone who turns to the channel sees the same trailer at the same moment.
// Trailerwright publishes the list (its tools/tv.py), and the films stay on the games' own sites.
const LIST = 'https://trailerwright.retroverse.studio/trailers.json', HOUR = 3600000;
export const ALL = 'https://2600.retroverse.studio/trailers.html', CARD = 5;       // seconds of title card before each film, which also gives the film time to load
let films = null, read = 0;
export const list = () => films;
export const fit = (l) => (l?.films ?? []).filter((f) => f.id && f.title && f.seconds > 0 && [f.film, f.poster, f.page].every((u) => /^https:\/\//.test(u ?? '')));
// Read when the channel is first turned to, and again after an hour. On your own computer a trailers.json in site/ is used if there is one, to try a list before it is published
export async function fetchList() {
  if (films && Date.now() - read < HOUR) return;
  for (const url of [...(location.hostname === 'localhost' ? ['trailers.json'] : []), LIST]) {
    try { const r = await fetch(url, { cache: 'no-cache' }), l = r.ok ? fit(await r.json()) : []; if (l.length) { films = l; read = Date.now(); return; } } catch { /* try the next */ }
  }
  if (!films) throw new Error('no list of trailers');
}
function shuffled(l, seed) {
  const a = [...l]; let s = Math.imul(seed + 1, 0x9e3779b1) >>> 0; const chance = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(chance() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a;
}
// One time round: every trailer once. The last of one round is never the first of the next
export function order(l, round) { const a = shuffled(l, round); if (a.length > 2 && a[0] === shuffled(l, round - 1).at(-1)) [a[0], a[1]] = [a[1], a[0]]; return a; }
// What is showing at a moment: `at` is the seconds since its card came up, so the film itself starts at CARD
export function showing(l, ms) {
  if (!l?.length) return null; const slot = (f) => Math.round((f.seconds + CARD) * 1000), whole = l.reduce((n, f) => n + slot(f), 0), round = Math.floor(ms / whole), a = order(l, round); let starts = round * whole, i = 0;
  while (i < a.length - 1 && starts + slot(a[i]) <= ms) starts += slot(a[i++]);
  const stops = starts + slot(a[i]); return { film: a[i], next: a[i + 1] ?? order(l, round + 1)[0], at: (ms - starts) / 1000, left: (stops - ms) / 1000, starts, stops };
}
// The card before each film: its painting, and its name
const art = new Map(); function poster(f) { if (!art.has(f.id)) { const i = new Image(); i.crossOrigin = 'anonymous'; i.src = f.poster; art.set(f.id, i); if (art.size > 4) art.delete(art.keys().next().value); } return art.get(f.id); }
export function card(p, w, h, o, missing) {
  const face = (n, s) => `${n} ${s}px "Avenir Next Condensed", Arial, sans-serif`, high = (w * 9) / 16, top = (h - high) / 2, i = poster(o.film); p.fillStyle = '#000'; p.fillRect(0, 0, w, h); p.imageSmoothingEnabled = true;
  if (i.complete && i.naturalWidth) { p.drawImage(i, 0, top, w, high); const g = p.createLinearGradient(0, top + high * 0.35, 0, top + high); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.6, 'rgba(0,0,0,.8)'); g.addColorStop(1, 'rgba(0,0,0,.92)'); p.fillStyle = g; p.fillRect(0, top, w, high + 1); }
  p.textAlign = 'center'; p.fillStyle = '#f3e6c8'; p.font = face(700, 24); p.fillText(missing ? 'THIS TRAILER HAS NOT ARRIVED' : 'COMING UP', w / 2, top + high - 92, w - 60); p.fillStyle = '#ffb43c'; p.font = face(800, 52); p.fillText(o.film.title.toUpperCase(), w / 2, top + high - 38, w - 60);
}
export const warm = (f) => { poster(f); };
