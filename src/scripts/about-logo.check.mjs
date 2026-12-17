import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const file = readFileSync(new URL('../../public/models/about-logo.glb', import.meta.url));
assert.equal(file.toString('ascii', 0, 4), 'glTF');
assert.equal(file.readUInt32LE(4), 2);
assert.equal(file.readUInt32LE(8), file.length);
assert.equal(file.toString('ascii', 16, 20), 'JSON');
const end = 20 + file.readUInt32LE(12);
const gltf = JSON.parse(file.toString('utf8', 20, end));
assert.equal(gltf.asset.version, '2.0');
assert.equal(file.readUInt32LE(end + 4), 0x004e4942); // BIN
const bin = file.subarray(end + 8);
assert.equal(file.readUInt32LE(end), bin.length);
assert.equal(gltf.buffers.length, 1);
assert.equal(gltf.buffers[0].uri, undefined);
for (const view of gltf.bufferViews) {
  assert.equal(view.buffer, 0);
  assert.ok(view.byteLength > 0 && (view.byteOffset ?? 0) + view.byteLength <= bin.length);
}

const children = node => node.children.map(i => gltf.nodes[i]);
const part = (parent, name) => {
  const matches = children(parent).filter(node => node.name === name);
  assert.equal(matches.length, 1, name);
  return matches[0];
};
const mesh = (parent, name) => {
  const primitives = gltf.meshes[part(parent, name).mesh].primitives;
  assert.ok(primitives.length, name);
  return primitives.map(({ attributes, material }) => {
    for (const key of ['POSITION', 'NORMAL', 'TEXCOORD_0']) {
      const accessor = gltf.accessors[attributes[key]];
      assert.ok(accessor.count >= 3 && gltf.bufferViews[accessor.bufferView], `${name}: ${key}`);
    }
    return gltf.materials[material].name;
  });
};
const [root] = gltf.scenes[gltf.scene].nodes.map(i => gltf.nodes[i]);
assert.deepEqual(mesh(part(root, 'Record'), 'Vinyl'), ['Edge', 'Grooves', 'Ink']);
const tonearm = part(root, 'Tonearm');
mesh(tonearm, 'Pivot');
const arm = part(tonearm, 'Arm');
mesh(arm, 'Rod');
mesh(arm, 'Headshell');
const logo = part(root, 'Logo');
assert.deepEqual(mesh(logo, 'Body'), ['Blue']);
assert.deepEqual(mesh(logo, 'Lettering'), ['Cream']);
for (let i = 1; i <= 4; i++) {
  const note = part(root, `Note${i}`);
  for (const piece of ['Head', 'Stem', 'Flag']) mesh(note, `Note${i}${piece}`);
}
for (let i = 1; i <= 3; i++) mesh(root, `Sparkle${i}`);

for (const image of gltf.images) {
  assert.equal(image.uri, undefined);
  assert.equal(image.mimeType, 'image/png');
  const { byteOffset = 0 } = gltf.bufferViews[image.bufferView];
  assert.equal(bin.toString('hex', byteOffset, byteOffset + 8), '89504e470d0a1a0a');
}
const materials = Object.fromEntries(gltf.materials.map(m => [m.name, m]));
const source = texture => gltf.images[gltf.textures[texture.index].source];
const grooves = source(materials.Grooves.pbrMetallicRoughness.baseColorTexture);
assert.ok(grooves);
for (const name of ['Blue', 'Cream', 'Sage', 'Butter', 'Ink']) {
  const normal = source(materials[name].normalTexture);
  assert.ok(normal && normal !== grooves, name);
}
console.log(`about-logo ok: ${gltf.nodes.length} nodes, ${gltf.images.length} embedded images`);
