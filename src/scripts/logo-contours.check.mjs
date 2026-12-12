import assert from 'node:assert/strict';
import { signedArea, traceShapes } from './logo-contours.js';

const size = 9;
const ring = new Uint8Array(size * size);
for (let y = 1; y < 8; y++) {
  for (let x = 1; x < 8; x++) ring[y * size + x] = x < 3 || x > 5 || y < 3 || y > 5 ? 1 : 0;
}
const shapes = traceShapes(ring, size, size, { tolerance: 0.1, minArea: 1 });
assert.equal(shapes.length, 1);
assert.equal(shapes[0].holes.length, 1);
assert.equal(signedArea(shapes[0].outer), 49);
assert.equal(signedArea(shapes[0].holes[0]), -9);
assert.equal(shapes[0].outer.length, 4);

const diagonal = new Uint8Array([1, 0, 0, 1]);
assert.equal(traceShapes(diagonal, 2, 2, { tolerance: 0.1, minArea: 1 }).length, 2);
console.log('logo-contours ok');
