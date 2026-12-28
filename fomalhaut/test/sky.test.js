import test from 'node:test';
import assert from 'node:assert/strict';
import { siderealTime, altitude, fomalhaut, sky, sentence } from '../sky.js';
import glyphs from '../glyphs.json' with { type: 'json' };

const near = (a, b, d) => assert.ok(Math.abs(a - b) < d, `${a} is not near ${b}`);

// Worked examples from Meeus, Astronomical Algorithms (12.a and 13.b).
test('sidereal time', () => near(siderealTime(Date.UTC(1987, 3, 10)), 197.693195, 0.001));
test('altitude of Venus from Washington', () =>
  near(altitude(Date.UTC(1987, 3, 10, 19, 21), 347.3193375, -6.719892, 38.921389, -77.065556), 15.1249, 0.01));

test('the printed time does not wander', () => {
  const start = Date.UTC(2026, 11, 28, 14);
  const seen = new Set();
  for (let s = 0; s < 4 * 3600; s += 37) seen.add(sentence(sky(start + s * 1000)));
  assert.equal(seen.size, 1);
});

test('every hour of a year', () => {
  const lights = new Set();
  let upHours = 0;
  for (let h = 0; h < 8766; h++) {
    const time = Date.UTC(2027, 0, 1) + h * 3600000;
    const s = sky(time);
    lights.add(s.light);
    upHours += s.up;
    assert.ok(s.height < 20.6 && s.next - time <= 86460000 && s.next >= time);
    assert.equal(fomalhaut(s.next) > -0.567, !s.up);
    for (const ch of sentence(s)) assert.ok(glyphs.chars[ch], `no glyph for "${ch}"`);
  }
  assert.deepEqual([...lights].sort(), [0, 1, 2, 3]);
  near(upHours / 365.25, 8.3, 0.2);
});
