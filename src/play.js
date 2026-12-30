// The console: 6502.ts's emulator (Stellerator, MIT, Christian Speckner and contributors), with its picture sent to the room's television.
import * as made from '6502.ts/lib/web/embedded/stellerator/Stellerator';
const unwrap = (m) => { let v = m; while (v && typeof v !== 'function') v = v.Stellerator ?? v.default; return v; }, Stellerator = unwrap(made);
// The emulator draws and then forgets its picture. The room copies it, so it has to keep it.
const canvas = document.getElementById('tube'), ask = canvas.getContext.bind(canvas); canvas.getContext = (kind, more) => ask(kind, { ...more, preserveDrawingBuffer: true });
const keys = new EventTarget(), KEY = { left: 37, right: 39, up: 38, down: 40, fire: 32, left2: 74, right2: 76, up2: 73, down2: 75, fire2: 66 }; let s = null, running = false, chain = Promise.resolve();
const next = (f) => (chain = chain.catch(() => {}).then(f));
export const screen = canvas, isRunning = () => running;
export const press = (name, down) => { const e = new Event(down ? 'keydown' : 'keyup'); Object.assign(e, { keyCode: KEY[name], shiftKey: false, ctrlKey: false, altKey: false }); keys.dispatchEvent(e); };
// The emulator plugs paddles in unless it is told not to, and Pick & Mix looks for them: `knobs` false says there are none.
// Our games draw an NTSC picture, which starts sooner than PAL and SECAM expect. Without a first line for them the top is cut off.
export const start = (bytes, type, volume, sw, standard = 'ntsc', ours = false, knobs = true) => next(async () => {
  s ??= new Stellerator(canvas, 'emulator-worker.js', { keyboardTarget: keys, fullscreenViaKeyboard: false, pauseViaKeyboard: false, resetViaKeyboard: false, enableGamepad: true, enableTouch: false, tvEmulation: 'composite', scalingMode: 'qis', phosphorLevel: 0.5, scanlineLevel: 0 });
  s.setVolume(volume); const state = await s.run(bytes, standard, { ...(type && { cartridgeType: type }), ...(ours && standard !== 'ntsc' && { frameStart: 20 }), ...(knobs || { emulatePaddles: false }) }); if (state === 'error') throw s.lastError() ?? new Error('The cartridge would not start.'); running = true; s.resize(); for (const k of ['color', 'left', 'right']) flip(k, sw[k]);
});
export const stop = () => next(async () => { running = false; await s?.stop(); }), pause = () => next(() => running && s.pause()), resume = () => next(() => running && s.resume()), volume = (v) => s?.setVolume(v);
// Forward on the console: colour, and A (the hard side) on the difficulty switches.
export function flip(id, forward) { const p = s?.getControlPanel(); if (!p) return; ({ color: () => p.color().toggle(!forward), left: () => p.difficultyPlayer1().toggle(!forward), right: () => p.difficultyPlayer2().toggle(!forward), select: () => p.select().toggle(forward), reset: () => p.reset().toggle(forward) })[id]?.(); }
