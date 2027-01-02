// The room's surfaces, painted on canvases, so the page needs no picture files for them.
import * as THREE from 'three';
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export function texture(c, across = 0, up = across) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (across) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(across, up); } return t; }
let seed = 7; const chance = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

export function wallpaper() {
  const [c, p] = canvas(256, 256); p.fillStyle = '#76552c'; p.fillRect(0, 0, 256, 256);
  const petal = (x, y) => { for (const [r, col] of [[62, '#40281a'], [50, '#94642e'], [36, '#b39763'], [22, '#6a3a20'], [9, '#b39763']]) { p.fillStyle = col; p.beginPath(); p.roundRect(x - r, y - r, r * 2, r * 2, r * 0.82); p.fill(); } };
  for (const [x, y] of [[64, 64], [192, 192], [64, 320], [64, -64 + 256], [192, 64]]) petal(x, y); return c;
}
export function wood(base = '#7a4a26', dark = '#4d2a12', planks = 0) {
  const [c, p] = canvas(512, 512); p.fillStyle = base; p.fillRect(0, 0, 512, 512); p.strokeStyle = dark;
  for (let i = 0; i < 150; i++) { const y = chance() * 512, bend = chance() * 14; p.globalAlpha = 0.05 + chance() * 0.2; p.lineWidth = 0.6 + chance() * 2.4; p.beginPath(); p.moveTo(0, y); p.bezierCurveTo(170, y + bend, 340, y - bend, 512, y); p.stroke(); }
  p.globalAlpha = 0.75; p.fillStyle = '#1c0d05'; for (let i = 0; i < planks; i++) p.fillRect(0, (i * 512) / planks, 512, 4); return c;
}
export function shag() {
  const [c, p] = canvas(512, 512); p.fillStyle = '#7c3f17'; p.fillRect(0, 0, 512, 512); const cols = ['#a9581f', '#c6752b', '#5d2c10', '#8d4a1c', '#d08a3e'];
  p.lineWidth = 2; for (let i = 0; i < 9000; i++) { const x = chance() * 512, y = chance() * 512, a = chance() * 6.3; p.strokeStyle = cols[i % 5]; p.globalAlpha = 0.55; p.beginPath(); p.moveTo(x, y); p.lineTo(x + Math.cos(a) * 8, y + Math.sin(a) * 8); p.stroke(); } return c;
}
export function rug() {
  const [c, p] = canvas(512, 512); [[256, '#3a1d0e'], [236, '#d9812a'], [196, '#f0d9a8'], [160, '#8e3b16'], [118, '#e3a63f'], [74, '#3a1d0e'], [36, '#d9812a']].forEach(([r, col]) => { p.fillStyle = col; p.beginPath(); p.arc(256, 256, r, 0, 7); p.fill(); });
  p.globalAlpha = 0.12; for (let i = 0; i < 5000; i++) { p.fillStyle = i % 2 ? '#000' : '#fff'; p.fillRect(chance() * 512, chance() * 512, 2, 5); } return c;
}
// The sky over Perth, where the station and the television keep their time.
export function sky(hour) {
  const [c, p] = canvas(256, 320), g = p.createLinearGradient(0, 0, 0, 320), look = hour < 5 || hour >= 20 ? ['#050a1c', '#16244a'] : hour < 7 ? ['#33406e', '#f0a26a'] : hour < 17 ? ['#4b93d1', '#c9e4f2'] : hour < 19 ? ['#46558f', '#f28a4a'] : ['#141c40', '#7a4a62'];
  g.addColorStop(0, look[0]); g.addColorStop(1, look[1]); p.fillStyle = g; p.fillRect(0, 0, 256, 320);
  if (hour < 5 || hour >= 19) for (let i = 0; i < 60; i++) { p.fillStyle = `rgba(255,255,255,${0.3 + chance() * 0.7})`; p.fillRect(chance() * 256, chance() * 210, 1.6, 1.6); }
  p.fillStyle = hour < 6 || hour >= 19 ? '#04070f' : '#2f4a2c'; p.beginPath(); p.moveTo(0, 320); for (let x = 0; x <= 256; x += 8) p.lineTo(x, 262 + Math.sin(x / 17) * 9 + Math.sin(x / 7) * 5); p.lineTo(256, 320); p.fill(); return c;
}
export function booklet(cart, sheet) {
  const [c, p] = canvas(380, 500); p.fillStyle = '#f0e4c4'; p.fillRect(0, 0, 380, 500); p.textAlign = 'center'; p.fillStyle = '#2c1a0f'; let size = 50; do p.font = `800 ${--size}px "Avenir Next Condensed", Arial, sans-serif`; while (size > 20 && p.measureText(cart.name.toUpperCase()).width > 340); p.fillText(cart.name.toUpperCase(), 190, 70, 340);
  BANDS.forEach((b, i) => { p.fillStyle = b; p.fillRect(0, 96 + i * 8, 380, 6); }); if (sheet && !cart.own) p.drawImage(sheet, (cart.at % 6) * 360, Math.floor(cart.at / 6) * 270, 360, 270, 20, 146, 340, 255); else { p.fillStyle = '#c8452b'; p.fillRect(20, 146, 340, 255); } p.fillStyle = '#2c1a0f'; p.font = '700 32px "Avenir Next Condensed", Arial, sans-serif'; p.fillText(cart.manual ? 'GAME MANUAL' : 'CONTROLS', 190, 458); return c;
}
// The channel numbers round the dial, with the one it is on lit
export function ring(channels, now) {
  const [c, p] = canvas(256, 256); p.textAlign = 'center'; p.textBaseline = 'middle'; for (const { n, label, turn } of channels) { const x = 128 - Math.sin(turn) * 104, y = 128 - Math.cos(turn) * 104; if (n === now) { p.fillStyle = '#ffb43c'; p.beginPath(); p.arc(x, y, 23, 0, 7); p.fill(); } p.fillStyle = n === now ? '#241006' : '#f3e6c8'; p.font = `800 ${label ? 25 : 34}px "Avenir Next", Arial, sans-serif`; p.fillText(label ?? n, x, y + 1); } return c;
}
export function listings() {
  const [c, p] = canvas(360, 480); p.fillStyle = '#c8452b'; p.fillRect(0, 0, 360, 480); p.textAlign = 'center'; p.fillStyle = '#fff1cf'; p.font = '900 78px "Avenir Next Condensed", Arial, sans-serif'; p.fillText("WHAT'S ON", 180, 92, 325); p.fillStyle = '#17120f'; p.beginPath(); p.roundRect(50, 140, 260, 200, 34); p.fill(); p.fillStyle = '#b9d9cf'; p.beginPath(); p.roundRect(68, 158, 176, 164, 28); p.fill(); p.fillStyle = '#ffb43c'; for (const y of [190, 235]) { p.beginPath(); p.arc(277, y, 15, 0, 7); p.fill(); } p.fillStyle = '#17120f'; p.font = '800 70px Georgia, serif'; p.fillText('4-10', 156, 264, 160); p.fillStyle = '#fff1cf'; p.font = '700 34px "Avenir Next Condensed", Arial, sans-serif'; p.fillText('FILMS AND CHANNELS', 180, 415, 325); return c;
}
export function cover(name, line, magazine) {
  const [c, p] = canvas(360, 480), face = magazine ? '900 74px "Avenir Next Condensed", Arial, sans-serif' : '700 60px Georgia, serif'; p.fillStyle = magazine ? '#1f6f6a' : '#e6dcc0'; p.fillRect(0, 0, 360, 480); p.textAlign = 'center'; p.fillStyle = magazine ? '#ffd891' : '#221a14'; p.font = face; p.fillText(name, 180, 78, 330);
  if (magazine) { ['#c8452b', '#e38b2c', '#f0c04a'].forEach((b, i) => { p.fillStyle = b; p.beginPath(); p.arc(180, 320, 130 - i * 34, 0, 7); p.fill(); }); p.fillStyle = '#17120f'; p.fillRect(166, 215, 28, 120); p.beginPath(); p.roundRect(100, 325, 160, 80, 12); p.fill(); p.fillStyle = '#d6301a'; p.beginPath(); p.arc(128, 350, 14, 0, 7); p.fill(); p.fillStyle = '#ffd891'; p.font = '700 24px "Avenir Next Condensed", Arial, sans-serif'; p.fillText(line, 180, 455, 330); }
  else { p.fillRect(20, 100, 320, 3); p.font = '700 36px Georgia, serif'; p.fillText('WHO TAPS ON', 180, 148, 320); p.fillText('A DEAD WIRE?', 180, 188, 320); p.fillStyle = '#8b8068'; p.fillRect(20, 210, 205, 130); for (let y = 0; y < 22; y++) for (const [x, w, from] of [[20, 97, 12], [128, 97, 12], [238, 102, 0]]) if (y >= from) p.fillRect(x, 216 + y * 11, w - ((y * 13) % 17), 4); } return c;
}
const BANDS = ['#c8452b', '#e38b2c', '#f0c04a', '#3f8f86'];
// The front of a drawer: a card in a brass holder
export function drawerFront({ name, count }) {
  const [c, p] = canvas(360, 384); p.drawImage(wood('#9a5f30', '#542c10'), 0, 0, 360, 384); p.strokeStyle = '#3a1d0a'; p.lineWidth = 6; p.strokeRect(12, 12, 336, 360); p.fillStyle = '#b99a52'; p.fillRect(24, 44, 312, 200); p.fillStyle = '#f3e6c8'; p.fillRect(36, 56, 288, 176); p.fillStyle = '#2c1a0f'; p.textAlign = 'center';
  const face = (n) => `800 ${n}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`, words = name.toUpperCase().split(' '), lines = ['']; p.font = face(62); for (const w of words) { const t = (lines.at(-1) + ' ' + w).trim(); if (p.measureText(t).width > 268 && lines.at(-1)) lines.push(w); else lines[lines.length - 1] = t; } const few = lines.length > 2 ? [lines[0], lines.slice(1).join(' ')] : lines; few.forEach((t, i) => p.fillText(t, 180, 132 + (i - (few.length - 1) / 2) * 56, 268)); p.font = '600 32px "Avenir Next Condensed", Arial, sans-serif'; p.fillText(count === 1 ? '1 cartridge' : `${count} cartridges`, 180, 218, 268); return c;
}
// The name of a shelf
export function plaque(name, more) {
  const [c, p] = canvas(864, 120); p.fillStyle = '#f3e6c8'; p.fillRect(0, 0, 864, 120); p.strokeStyle = '#c8452b'; p.lineWidth = 6; p.strokeRect(9, 9, 846, 102); p.fillStyle = '#2c1a0f'; p.textAlign = 'center'; p.textBaseline = 'middle'; p.font = '800 62px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif'; p.fillText(name.toUpperCase(), 432, 64, more ? 600 : 800); if (more) { p.fillStyle = '#c8452b'; for (const d of [-1, 1]) { p.beginPath(); p.moveTo(432 + d * 385, 60); p.lineTo(432 + d * 345, 34); p.lineTo(432 + d * 345, 86); p.fill(); } } return c;
}
export function label(cart, sheet) {
  if (cart.blank) {   // a plain sticker, written on by hand
    const [c, p] = canvas(360, 384); p.fillStyle = '#f7f1e1'; p.fillRect(0, 0, 360, 384); p.strokeStyle = '#b9ac8f'; p.lineWidth = 3; p.setLineDash([14, 10]); p.strokeRect(16, 16, 328, 352); p.setLineDash([]);
    p.fillStyle = '#23409a'; p.textAlign = 'center'; p.font = '700 66px "Marker Felt", "Comic Sans MS", "Segoe Print", cursive'; p.fillText('LOAD', 180, 102, 300); p.fillText('YOUR OWN', 180, 176, 300); p.strokeStyle = '#c8452b'; p.lineWidth = 20; p.lineCap = 'round'; p.beginPath(); p.moveTo(180, 222); p.lineTo(180, 332); p.moveTo(125, 277); p.lineTo(235, 277); p.stroke(); return c;
  }
  const [c, p] = canvas(360, 384); p.fillStyle = '#14100d'; p.fillRect(0, 0, 360, 384);
  p.fillStyle = '#f3e6c8'; let size = 38; const words = (cart.short ?? cart.name).toUpperCase(); do { p.font = `800 ${--size}px "Avenir Next Condensed", "Arial Narrow", Arial, sans-serif`; } while (size > 17 && p.measureText(words).width > 332); p.textBaseline = 'middle'; p.fillText(words, 14, 42, 332);
  BANDS.forEach((b, i) => { p.fillStyle = b; p.fillRect(0, 78 + i * 7, 360, 5); });
  if (sheet && !cart.own) p.drawImage(sheet, (cart.at % 6) * 360, Math.floor(cart.at / 6) * 270, 360, 270, 0, 110, 360, 270);
  else { const mix = parseInt(cart.id.slice(-2), 16) || 0; p.fillStyle = ['#e9d9b4', '#d9e0c4', '#e6cdb8', '#cddcdc'][mix >> 6]; p.fillRect(0, 110, 360, 270); BANDS.map((_, i) => BANDS[(i + mix) % 4]).forEach((b, i) => { p.strokeStyle = b; p.lineWidth = 17; p.beginPath(); p.arc(180, 390, 190 - i * 24, Math.PI, 0); p.stroke(); }); p.fillStyle = '#4a2a14'; p.font = '700 24px "Avenir Next Condensed", Arial, sans-serif'; p.textAlign = 'center'; p.fillText('YOUR OWN CARTRIDGE', 180, 150); }
  return c;
}
