import assert from 'node:assert/strict';
import { approachState } from './approach-progress.js';

assert.deepEqual([-1, 0, 0.249, 0.25, 0.499, 0.5, 0.749, 0.75, 1, 2].map((x) => approachState(x).stage), [0, 0, 0, 1, 1, 2, 2, 3, 3, 3]);
assert.deepEqual(approachState(-1), approachState(0));
assert.deepEqual(approachState(2), approachState(1));
assert.deepEqual(approachState(NaN), approachState(0));
assert.deepEqual([0, 0.25, 0.5, 0.75].map((x) => [approachState(x).stage, approachState(x).time]), [[0, 0], [1, 2.6], [2, 7.6], [3, 13.9]]);
assert.equal(approachState(1).time, 479 / 30);
assert.ok(approachState(1).time < 16);
const samples = [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.89, 1];
assert.deepEqual(samples.map(approachState), samples.toReversed().map(approachState).toReversed());
for (const x of samples) {
  const { label, launch, time } = approachState(x);
  assert.ok(label >= 0 && label <= 1 && launch >= 0 && launch <= 1 && time >= 0 && time < 16);
}
console.log('Approach progress: stage boundaries, clamps, reversible states pass.');
