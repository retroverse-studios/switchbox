// Channel 10's programme: every trailer once in each round, never the same one twice running, and no gaps.
import test from 'node:test'; import assert from 'node:assert/strict'; import { CARD, fit, order, showing } from '../src/trailers.js';
const some = (n) => Array.from({ length: n }, (_, i) => ({ id: 't' + i, title: 'T' + i, seconds: 50 + (i % 7) + 0.37, film: 'https://a/f', poster: 'https://a/p', page: 'https://a/' })), T0 = Date.UTC(2027, 0, 2, 3, 4, 5);
test('a round has every trailer once, in an order that changes', () => {
  const l = some(57), a = order(l, 900000), b = order(l, 900001); assert.equal(new Set(a).size, 57); assert.equal(a.length, 57); assert.notDeepEqual(a, b); assert.deepEqual(a, order(l, 900000));
});
test('one follows another with no gap, no repeat and the right next', () => {
  for (const n of [3, 4, 57]) { let t = showing(some(n), T0); const l = some(n); for (let i = 0; i < n * 40; i++) { const u = showing(l, t.stops); assert.equal(u.starts, t.stops); assert.equal(u.at, 0); assert.equal(u.film.id, t.next.id); assert.notEqual(u.film.id, t.film.id); assert.equal(showing(l, t.stops - 1).film.id, t.film.id); t = u; } }
});
test('the place in the film is right, and a slot is the card and the film', () => { const l = some(5), t = showing(l, T0), m = showing(l, t.starts + 12345); assert.equal(m.at, 12.345); assert.ok(Math.abs(t.stops - t.starts - (t.film.seconds + CARD) * 1000) < 1); });
test('one trailer, two, or none', () => { assert.equal(showing([], T0), null); assert.equal(showing(null, T0), null); for (const n of [1, 2]) assert.ok(showing(some(n), T0).next); });
test('a line that could not play is left out', () => { const [a, b] = some(2); assert.deepEqual(fit({ films: [a, { ...b, film: 'javascript:1' }, { ...b, seconds: 0 }, { id: 'x' }] }), [a]); assert.deepEqual(fit(null), []); });
