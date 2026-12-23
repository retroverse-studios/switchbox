// Switchbox Radio: the station's own stream, what it says is playing, and the wave on the radio's screen.
export const STATION = 'https://radio.retroverse.studio', SITE = 'https://switchbox-radio.retroverse.studio/';
// The station's day, in Perth hours, as station/radio.liq has it.
const SHOWS = [[2, 'Test Pattern'], [6, 'Breakfast'], [10, 'Music'], [12, 'Afternoon'], [18, 'Cartridge Classics'], [21, 'Late Night']], HOUR = 3600000;
export const air = new Audio(); air.crossOrigin = 'anonymous'; air.preload = 'none';
export let news = null; let meter = null, bytes = null, level = 0, wanted = false;
export async function read() { try { const r = await fetch(STATION + '/np/now-playing.json', { cache: 'no-store' }); if (!r.ok) throw 0; const d = await r.json(); news = d.now && Date.now() / 1000 - d.now.started < 1200 ? d : null; } catch { news = null; } return news; }
export function start(audio, out) { if (!meter) { meter = audio.createAnalyser(); meter.fftSize = 1024; bytes = new Uint8Array(meter.fftSize); audio.createMediaElementSource(air).connect(meter).connect(out); } wanted = true; air.src = STATION + '/live'; return air.play().catch(() => { wanted = false; }); }
export function stop() { wanted = false; if (!air.src) return; air.pause(); air.removeAttribute('src'); air.load(); }
export const playing = () => wanted && !air.paused && air.readyState > 2, tuning = () => wanted && !playing();
export const ear = () => (playing() ? meter : null);
export const loudness = () => level;
export function shows() { const perth = Math.floor((Date.now() + 8 * HOUR) / 86400000) * 86400000 - 8 * HOUR, all = [0, 1].flatMap((d) => SHOWS.map(([h, name]) => ({ name, starts: perth + (d * 24 + h) * HOUR }))); const i = all.findIndex((x) => x.starts > Date.now()); return all.slice(i, i + 3); }
const FACE = '"Avenir Next Condensed", "Arial Narrow", Arial, sans-serif'; let slid = 0, gain = 1.5;
export function paint(ctx, w, h, dt, lit) {
  ctx.fillStyle = lit ? '#1b0d02' : '#0b0602'; ctx.fillRect(0, 0, w, h); ctx.textBaseline = 'middle'; ctx.fillStyle = lit ? '#ffb43c' : '#5b3510'; ctx.font = `700 25px ${FACE}`; ctx.fillText('SWITCHBOX RADIO', 18, 26); ctx.textAlign = 'right'; ctx.fillText(!lit ? 'OFF' : playing() ? (news?.show ?? 'ON AIR').toUpperCase() : tuning() ? 'TUNING IN' : 'READY', w - 18, 26); ctx.textAlign = 'left';
  if (!lit) { level = 0; return; }
  const n = news?.now, words = n ? [n.title, n.game].filter(Boolean).join('   ·   ') : 'The station is not answering'; ctx.font = `800 42px ${FACE}`; ctx.fillStyle = '#ffd891'; const long = ctx.measureText(words).width, room = w - 36;
  ctx.save(); ctx.beginPath(); ctx.rect(18, 44, room, 56); ctx.clip(); if (long <= room) { slid = 0; ctx.fillText(words, 18, 73); } else { slid = (slid + dt * 42) % (long + 90); ctx.fillText(words, 18 - slid, 73); ctx.fillText(words, 18 - slid + long + 90, 73); } ctx.restore();
  ctx.strokeStyle = 'rgba(255,180,60,.16)'; ctx.lineWidth = 1; ctx.beginPath(); for (let x = 18; x < w; x += 43) { ctx.moveTo(x, 106); ctx.lineTo(x, h - 10); } for (const y of [106, 142, h - 14]) { ctx.moveTo(18, y); ctx.lineTo(w - 18, y); } ctx.stroke();
  const mid = 142; let sum = 0; ctx.strokeStyle = '#ffb43c'; ctx.shadowColor = '#ff8a1c'; ctx.shadowBlur = 9; ctx.lineWidth = 3; ctx.beginPath();
  if (playing()) { meter.getByteTimeDomainData(bytes); let from = 0; for (let i = 1; i < 400; i++) if (bytes[i - 1] < 128 && bytes[i] >= 128) { from = i; break; } const many = 560; let peak = 0.02; for (const b of bytes) peak = Math.max(peak, Math.abs(b - 128) / 128); gain += (Math.min(9, 0.85 / peak) - gain) * 0.06; for (let i = 0; i < many; i++) { const v = (bytes[from + i] - 128) / 128; sum += v * v; const x = 18 + (i / (many - 1)) * room, y = mid - Math.max(-1, Math.min(1, v * gain)) * 33; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } level = Math.max(Math.sqrt(sum / many), level * 0.9); } else { level = 0; ctx.moveTo(18, mid); ctx.lineTo(w - 18, mid); }
  ctx.stroke(); ctx.shadowBlur = 0;
}
