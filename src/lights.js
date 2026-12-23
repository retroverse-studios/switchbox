// The radio, full screen: patterns that move with the sound. Each is a few lines of a shader, and one melts into the next.
// The beat moves shapes and shifts colours. It never flashes the whole screen, which can harm some people.
export const PATTERNS = ['Swirl', 'Silk', 'Julia', 'Mandala', 'Ribbons', 'Deep dive', 'Lava lamp'];
const STAY = 26, MELT = 4, SCOPE = [0, 0.7, 0.8, 0.45, 0, 0.8, 0.35], WAVE = 512;
const VERT = '#version 300 es\nin vec2 at; out vec2 uv; void main() { uv = at * .5 + .5; gl_Position = vec4(at, 0., 1.); }';
const HEAD = `#version 300 es
precision highp float; in vec2 uv; out vec4 ink; uniform sampler2D before, sound; uniform vec2 size; uniform float t, bass, mid, high, beat, soft, drift, melt, k, folds; uniform int a, b;
#define TAU 6.2831853
float wave(float x) { return texture(sound, vec2(x, .5)).r; }
float ends(float x) { return smoothstep(0., .12, x) * smoothstep(1., .88, x); }
mat2 turn(float x) { float c = cos(x), s = sin(x); return mat2(c, -s, s, c); }
vec3 pal(float x) { return mix(vec3(.5), vec3(.76, .72, .78), soft) + mix(.5, .24, soft) * cos(TAU * (x + vec3(0., .33, .67) + drift)); }`;
const DRAW = `${HEAD}
vec3 swirl(vec2 p) {
  float r = length(p), way = atan(p.y, p.x), asp = size.x / size.y; vec2 q = turn((.010 * sin(t * .21) + .022 * sin(r * 2.6 - t * .5) + .01 * mid) * k) * p * (1. - (.009 + .016 * bass) * k);
  vec3 was = texture(before, q / vec2(asp, 1.) * .5 + .5).rgb; was = mix(was, was.gbr, .0015 * k) * pow(.991, k); float grey = dot(was, vec3(.333)); was = max(vec3(0.), mix(vec3(grey), was, 1. + .006 * k)); // keeps the colour in
  float d = abs(r - .34 - .1 * bass - .3 * wave(abs(way) / 3.1416)), e = abs(r - .75 - .2 * wave(1. - abs(way) / 3.1416));
  was = max(was, pal(t * .09 - r * 1.6 + .08 * sin(way * 3. + t)) * smoothstep(.42 + .1 * bass, .05, r) * .8);
  return max(was, pal(t * .06 + way / TAU) * smoothstep(.035, 0., d)) + pal(t * .06 + .5 - way / TAU) * smoothstep(.02, 0., e) * .1 * k;
}
vec3 silk(vec2 p) {
  vec2 q = p * 1.2; for (float i = 1.; i < 7.; i++) q += .62 / i * sin(i * q.yx * 1.15 + t * vec2(.31, .23) + vec2(1.7, .9) * i + bass * .5);
  float v = sin(q.x * 1.4 + q.y); return pal(v * .28 + q.y * .09 + t * .025) * (.82 + .18 * sin(q.x * 3. - q.y * 2. + t * .4));
}
vec3 julia(vec2 p) {
  float w = t * .055 + 2.2, n = 0., trap = 9.; vec2 c = (.7885 - .01 * beat) * vec2(cos(w), sin(w)), z = turn(t * .04) * p * (1.12 - .1 * bass); bool out1 = false;
  for (int i = 0; i < 90; i++) { z = vec2(z.x * z.x - z.y * z.y, 2. * z.x * z.y) + c; trap = min(trap, abs(z.x + z.y)); if (dot(z, z) > 64.) { out1 = true; break; } n++; }
  if (!out1) return pal(trap * 1.5 + t * .05) * .8; n -= log2(log2(dot(z, z))) - 2.; return pal(sqrt(max(n, 0.)) * .17 + t * .04 + high * .1) * smoothstep(-1., 7., n);
}
vec3 mandala(vec2 p) {
  p = turn(t * .07) * p; float r = length(p) + 1e-4, seg = TAU / folds, way = abs(mod(atan(p.y, p.x), seg) - seg * .5); vec2 q = r * vec2(cos(way), sin(way)) * (2.1 - .3 * bass) - vec2(1. + .3 * sin(t * .17), .2 * cos(t * .13));
  for (float i = 1.; i < 5.; i++) q = abs(turn(.5 + t * .03) * q) - .36 / i + .12 * sin(q.yx * 2.4 + t * .4);
  float ring = sin(9. * log(r + .06) - t * 1.3 + 2.4 * wave(way / seg * 2.)); return pal(length(q) * .55 + ring * .1 - t * .05) * (.74 + .2 * ring + .1 * cos(q.x * 9.));
}
vec3 ribbons(vec2 p) {
  vec3 c = pal(uv.y * .3 + t * .02 + .5) * mix(.1, .26, uv.y); for (float i = 0.; i < 9.; i++) { float s = wave(fract(uv.x * .5 + i * .055)) * ends(uv.x), y = sin(p.x * (.62 + .11 * i) + t * (.35 + .06 * i) + i * .8) * .36 + (i - 4.) * .09 + s * (.18 + .05 * i), d = abs(p.y - y); c += pal(i * .1 + uv.x * .3 + t * .035) * (.011 / (d + .011) * .8 + smoothstep(.2, 0., d) * .13); }
  return 1. - exp(-c * 1.25);
}
vec3 dive(vec2 p) {
  float s = exp(mix(.1, -6.3, .5 - .5 * cos(t * .045 + .6))) * (1. - .06 * bass), n = 0.; vec2 c = mix(vec2(-.6, 0.), vec2(-.743643887, .131825904), smoothstep(1., .25, s)) + turn(t * .035) * p * s, z = vec2(0.); bool out1 = false;
  for (int i = 0; i < 190; i++) { z = vec2(z.x * z.x - z.y * z.y, 2. * z.x * z.y) + c; if (dot(z, z) > 64.) { out1 = true; break; } n++; }
  if (!out1) return pal(t * .05 + .5) * .16; n -= log2(log2(dot(z, z))) - 2.; return pal(sqrt(max(n, 0.)) * .22 - t * .06) * smoothstep(-1., 5., n);
}
vec3 lava(vec2 p) {
  float f = 0., asp = size.x / size.y; for (float i = 0.; i < 10.; i++) { vec2 at = vec2(sin(i * 2.4 + t * .11) * asp * .72, sin(t * (.15 + .021 * i) + i * 1.9) * 1.05); float r = .17 + .07 * sin(i * 3.1) + .05 * bass; vec2 d = p - at + .05 * sin(p.yx * 4. + t * .5); f += r * r / (dot(d, d) + .002); }
  float in1 = smoothstep(.93, 1.07, f); return mix(pal(uv.y * .3 + .55 + t * .02) * (.2 + .3 * min(f, 1.)), pal(min(f, 4.) * .09 + uv.y * .4 + t * .03), in1);
}
vec3 one(int n, vec2 p) { return n == 0 ? swirl(p) : n == 1 ? silk(p) : n == 2 ? julia(p) : n == 3 ? mandala(p) : n == 4 ? ribbons(p) : n == 5 ? dive(p) : lava(p); }
void main() { vec2 p = (uv * 2. - 1.) * vec2(size.x / size.y, 1.); vec3 c = one(a, p); if (melt > 0.) c = mix(c, one(b, p), melt); ink = vec4(clamp(c, 0., 1.), 1.); }`;
// On top, at the full size of the screen: the smooth wave, softer corners, and a little grain so the colours do not band
const SHOW = `${HEAD} uniform float scope;
void main() {
  vec3 c = texture(before, uv).rgb; float y = wave(uv.x) * .42 * ends(uv.x), rise = (wave(uv.x + .004) * ends(uv.x + .004) - wave(uv.x - .004) * ends(uv.x - .004)) * .42 / (.016 * size.x / size.y), d = abs(uv.y * 2. - 1. - y) / sqrt(1. + rise * rise);
  c = mix(c, vec3(1., .98, .94), clamp(smoothstep(.009, .003, d) * .95 + .008 / (d + .012) * .55, 0., 1.) * scope); c *= 1. - .3 * dot(uv - .5, uv - .5) * 2.;
  ink = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + fract(t)) * 43758.5453) - .5) / 160., 1.);
}`;
export function makeLights(canvas, ear) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) return null;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), float = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float');
  const program = (frag) => { const p = gl.createProgram(); for (const [kind, text] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]]) { const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.bindAttribLocation(p, 0, 'at'); gl.linkProgram(p); const at = {}; return { p, at: (n) => (at[n] ??= gl.getUniformLocation(p, n)) }; };
  const paint = program(DRAW), show = program(SHOW); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const picture = () => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return x; };
  const line = new Float32Array(WAVE), sound = picture(), two = [0, 1].map(() => ({ x: picture(), f: gl.createFramebuffer() })), raw = new Uint8Array(1024), tones = new Uint8Array(512);
  let fine = 1, w = 0, h = 0, raf = 0, last = 0, t = Math.random() * 200, drift = Math.random(), bass = 0, mid = 0, high = 0, usual = 0.3, beat = 0, gain = 1.5, a = 0, b = 0, melt = 0, since = 0, folds = 6, slow = 0, told = () => {};
  function fit() {
    const dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(innerWidth * dpr), H = Math.round(innerHeight * dpr); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } const s = Math.min(1, 1500 / Math.max(W, H)) * fine, nw = Math.max(2, Math.round(W * s)), nh = Math.max(2, Math.round(H * s)); if (nw === w && nh === h) return; w = nw; h = nh;
    for (const { x, f } of two) { gl.bindTexture(gl.TEXTURE_2D, x); if (float) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); }
  }
  // The sound: a smoothed wave, how much bass, middle and treble there is, and a beat that swells and fades
  function hear(dt, now) {
    const m = ear(), ease = (from, to, up, down) => from + (to - from) * (1 - Math.exp(-dt * (to > from ? up : down))); let lo = 0.25 + 0.15 * Math.sin(now * 0.9), md = 0.25 + 0.1 * Math.sin(now * 0.61), hi = 0.15;
    if (m) { m.getByteTimeDomainData(raw); m.getByteFrequencyData(tones); const mean = (from, to) => { let s = 0; for (let i = from; i < to; i++) s += tones[i]; return s / (to - from) / 255; }; lo = mean(1, 6); md = mean(6, 60); hi = mean(60, 220); }
    let from = 0, peak = 0.02; if (m) { for (let i = 1; i < 480; i++) if (raw[i - 1] < 128 && raw[i] >= 128) { from = i; break; } for (const v of raw) peak = Math.max(peak, Math.abs(v - 128) / 128); gain += (Math.min(7, 0.8 / peak) - gain) * Math.min(1, dt * 3); }
    const new1 = Array.from({ length: WAVE }, (_, i) => (m ? ((raw[from + i] - 128) / 128) * gain : 0.35 * Math.sin(i * 0.05 + now * 1.4) * Math.sin(i * 0.011 - now * 0.5))); for (let i = 0; i < WAVE; i++) { let s = 0, n = 0; for (let j = Math.max(0, i - 11); j <= Math.min(WAVE - 1, i + 11); j++) { s += new1[j]; n++; } line[i] += (s / n - line[i]) * (1 - Math.exp(-dt * 16)); }
    usual = ease(usual, lo, 0.8, 0.8); beat = ease(beat, Math.max(0, Math.min(1, (lo - usual) * 5)), 9, 2.5); bass = ease(bass, lo, 8, 3); mid = ease(mid, md, 6, 3); high = ease(high, hi, 6, 3);
  }
  function put(q, to, from) {
    gl.useProgram(q.p); gl.bindFramebuffer(gl.FRAMEBUFFER, to?.f ?? null); const [x, y] = to ? [w, h] : [canvas.width, canvas.height]; gl.viewport(0, 0, x, y); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, sound); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, from.x); gl.uniform1i(q.at('before'), 0); gl.uniform1i(q.at('sound'), 1); gl.uniform2f(q.at('size'), x, y);
    const s = melt * melt * (3 - 2 * melt), all = { t, bass, mid, high, beat, drift, folds, melt: s, k: Math.min(3, step * 60), soft: 0.5 + 0.5 * Math.sin(t * 0.045), scope: SCOPE[a] * (1 - s) + SCOPE[b] * s }; for (const n in all) gl.uniform1f(q.at(n), all[n]); gl.uniform1i(q.at('a'), a); gl.uniform1i(q.at('b'), b); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  let step = 1 / 60;
  function frame(ms) {
    raf = requestAnimationFrame(frame); const real = (ms - last) / 1000; last = ms; step = Math.min(0.1, Math.max(0.001, real)); fit(); hear(step, ms / 1000); const pace = calm.matches ? 0.3 : 1; t += step * pace * (0.55 + 1.1 * mid + 0.5 * beat); drift += step * pace * (0.008 + 0.02 * beat);
    // A slow computer gets a coarser picture, and keeps its speed
    slow = real > 0.024 && real < 0.5 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 40 && fine > 0.35) { fine *= 0.75; slow = 0; }
    since += step; if (melt > 0 || b !== a) { melt = Math.min(1, melt + step / MELT); if (melt >= 1) { a = b; melt = 0; since = 0; } } else if (since > STAY) next(0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, sound); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, WAVE, 1, 0, gl.RED, gl.FLOAT, line); put(paint, two[1], two[0]); two.reverse(); put(show, null, two[0]);
  }
  // by: 1 for the next, -1 for the one before, 0 for any other
  function next(by) { if (melt > 0.5) a = b; const n = PATTERNS.length; b = by ? (b + by + n) % n : (a + 1 + Math.floor(Math.random() * (n - 1))) % n; if (b === a) { melt = 0; return; } melt = 0.001; if (b === 3) folds = [5, 6, 8, 10][Math.floor(Math.random() * 4)]; told(PATTERNS[b]); }
  return { next, start(tell) { told = tell; if (raf) return; last = performance.now(); since = 0; slow = 0; raf = requestAnimationFrame(frame); told(PATTERNS[b]); }, stop() { cancelAnimationFrame(raf); raf = 0; }, set(n) { a = b = n; melt = 0; since = 0; told(PATTERNS[n]); }, state: () => ({ name: PATTERNS[b], running: !!raf, fine, wide: w, bass, mid, beat, melt }) };
}
