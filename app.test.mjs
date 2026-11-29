import assert from 'node:assert/strict';
import test from 'node:test';
import { fourBar } from './app.mjs';
test('both assembled modes keep the link lengths and reflect at angle zero', () => {
  const left = fourBar(5, 2, 4, 3, 0);
  const right = fourBar(5, 2, 4, 3, 0, -1);
  assert.equal(left.state, 'Assembled');
  assert.equal(left.joint[0], right.joint[0]);
  assert.ok(Math.abs(left.joint[1] + right.joint[1]) < 1e-12);
  for (const result of [left, right, fourBar(5, 2, 4, 3, 145)]) {
    const [x, y] = result.joint;
    assert.ok(Math.abs(Math.hypot(x - 5, y) - 3) < 1e-10);
    assert.ok(Math.abs(Math.hypot(x - result.crankPin[0], y - result.crankPin[1]) - 4) < 1e-10);
  }
});
test('collinear, unreachable and coincident pivots have explicit states', () => {
  assert.equal(fourBar(8, 2, 3, 3, 0).state, 'Toggle position');
  assert.equal(fourBar(9, 2, 3, 3, 180).joint, null);
  assert.equal(fourBar(2, 2, 3, 3, 0).state, 'Coincident pivot');
  assert.throws(() => fourBar(0, 2, 3, 3, 0), RangeError);
});
