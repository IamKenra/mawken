import * as THREE from 'three';
import { traceShapes } from './logo-contours.js';

const MASK_WIDTH = 480;

// Blue mask is the logo body; transparent pixels enclosed by it are the MawKen lettering cut-outs.
function logoMasks(image) {
  const width = MASK_WIDTH;
  const height = Math.round(width * image.naturalHeight / image.naturalWidth);
  const source = document.createElement('canvas');
  source.width = width;
  source.height = height;
  const context = source.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0, width, height);
  const pixels = context.getImageData(0, 0, width, height).data;
  const body = new Uint8Array(width * height);
  for (let i = 0; i < body.length; i++) body[i] = pixels[i * 4 + 3] > 127 ? 1 : 0;

  const outside = new Uint8Array(width * height);
  const queue = [];
  const visit = (x, y) => {
    const i = y * width + x;
    if (!body[i] && !outside[i]) { outside[i] = 1; queue.push(i); }
  };
  for (let x = 0; x < width; x++) { visit(x, 0); visit(x, height - 1); }
  for (let y = 0; y < height; y++) { visit(0, y); visit(width - 1, y); }
  while (queue.length) {
    const i = queue.pop();
    const x = i % width;
    const y = (i - x) / width;
    if (x > 0) visit(x - 1, y);
    if (x < width - 1) visit(x + 1, y);
    if (y > 0) visit(x, y - 1);
    if (y < height - 1) visit(x, y + 1);
  }
  const lettering = new Uint8Array(width * height);
  for (let i = 0; i < lettering.length; i++) lettering[i] = !body[i] && !outside[i] ? 1 : 0;
  return { width, height, body, lettering };
}

function toShapes(traced, width, height, scale) {
  const point = ([x, y]) => new THREE.Vector2((x - width / 2) * scale, (height / 2 - y) * scale);
  return traced.map(({ outer, holes }) => {
    const shape = new THREE.Shape(outer.map(point));
    shape.holes = holes.map((hole) => new THREE.Path(hole.map(point)));
    return shape;
  });
}

function noiseTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d');
  const data = context.createImageData(size, size);
  for (let i = 0; i < data.data.length; i += 4) {
    const value = 150 + Math.random() * 70;
    data.data.set([value, value, value, 255], i);
  }
  context.putImageData(data, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  return texture;
}

function grooveTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d');
  const center = size / 2;
  context.fillStyle = '#23260f';
  context.fillRect(0, 0, size, size);
  for (let radius = center * 0.36; radius < center * 0.98; radius += 3) {
    context.strokeStyle = `rgba(255, 248, 207, ${0.035 + (radius % 7) * 0.006})`;
    context.lineWidth = 1;
    context.beginPath();
    context.arc(center, center, radius, 0, Math.PI * 2);
    context.stroke();
  }
  // Two soft sheen wedges make rotation readable on a matte disc.
  for (const angle of [0.4, 0.4 + Math.PI]) {
    const sheen = context.createConicGradient(angle, center, center);
    sheen.addColorStop(0, 'rgba(255, 248, 207, 0)');
    sheen.addColorStop(0.06, 'rgba(255, 248, 207, 0.13)');
    sheen.addColorStop(0.12, 'rgba(255, 248, 207, 0)');
    sheen.addColorStop(1, 'rgba(255, 248, 207, 0)');
    context.fillStyle = sheen;
    context.beginPath();
    context.arc(center, center, center * 0.98, 0, Math.PI * 2);
    context.arc(center, center, center * 0.36, 0, Math.PI * 2, true);
    context.fill();
  }
  context.fillStyle = '#f6e6a5';
  context.beginPath();
  context.arc(center, center, center * 0.33, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#e4572e';
  context.beginPath();
  context.moveTo(center, center);
  context.arc(center, center, center * 0.33, -0.5, 0.5);
  context.fill();
  context.fillStyle = '#343b1b';
  context.beginPath();
  context.arc(center, center, center * 0.035, 0, Math.PI * 2);
  context.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export async function mountAboutLogo(canvas) {
  const visual = canvas.closest('.about-visual');
  const image = new Image();
  image.src = visual.querySelector('.about-logo-fallback').currentSrc || canvas.dataset.logoSrc;
  await image.decode();

  const masks = logoMasks(image);
  const scale = 3.1 / masks.width;
  const bodyShapes = toShapes(traceShapes(masks.body, masks.width, masks.height, { tolerance: 0.7, minArea: 12 }), masks.width, masks.height, scale);
  const letterShapes = toShapes(traceShapes(masks.lettering, masks.width, masks.height, { tolerance: 0.6, minArea: 6 }), masks.width, masks.height, scale);
  if (!bodyShapes.length || !letterShapes.length) throw new Error('Logo contour unavailable');

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  camera.position.set(0.45, 0.35, 6.4);
  camera.lookAt(0, 0, -0.6);

  scene.add(new THREE.HemisphereLight(0xfff8cf, 0x3a4a2a, 1.6));
  const key = new THREE.DirectionalLight(0xfff3d6, 2.6);
  key.position.set(-3.5, 4.5, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 6;
  key.shadow.bias = -0.0008;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 16 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xc8d69b, 0.9);
  rim.position.set(4, 1, -3);
  scene.add(rim);

  const bumpMap = noiseTexture();
  const clay = (color, roughness = 0.92) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, bumpMap, bumpScale: 0.6 });
  const blue = clay(0x3971b8);
  const white = clay(0xfffbea);
  const ink = clay(0x343b1b, 0.85);
  const butter = clay(0xf6e6a5);
  const sage = clay(0xc8d69b);

  const record = new THREE.Group();
  record.position.set(0, 0, -0.6);
  scene.add(record);
  const vinyl = new THREE.Mesh(
    new THREE.CylinderGeometry(1.8, 1.8, 0.08, 96),
    [new THREE.MeshStandardMaterial({ color: 0x23260f, roughness: 0.8 }), new THREE.MeshStandardMaterial({ map: grooveTexture(), roughness: 0.78 }), ink],
  );
  vinyl.rotation.x = Math.PI / 2;
  vinyl.receiveShadow = true;
  record.add(vinyl);

  const tonearm = new THREE.Group();
  tonearm.position.set(1.48, 1.5, -0.35);
  scene.add(tonearm);
  const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.24, 32), sage);
  pivot.rotation.x = Math.PI / 2;
  tonearm.add(pivot);
  const arm = new THREE.Group();
  tonearm.add(arm);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 16), butter);
  rod.position.set(-0.75, 0, 0.16);
  rod.rotation.z = Math.PI / 2;
  rod.castShadow = true;
  arm.add(rod);
  const headshell = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.14), ink);
  headshell.position.set(-1.55, -0.05, 0.16);
  headshell.rotation.z = -0.35;
  headshell.castShadow = true;
  arm.add(headshell);

  const logo = new THREE.Group();
  scene.add(logo);
  const depth = 0.38;
  const bevel = { bevelEnabled: true, bevelSegments: 3, curveSegments: 1, bevelSize: 0.022, bevelThickness: 0.03 };
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(bodyShapes, { depth, ...bevel }), blue);
  body.position.z = -depth / 2;
  const letters = new THREE.Mesh(new THREE.ExtrudeGeometry(letterShapes, { depth: depth + 0.12, ...bevel, bevelSize: 0.012 }), white);
  letters.position.z = -depth / 2;
  for (const mesh of [body, letters]) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    logo.add(mesh);
  }

  const notes = [blue, white, sage, butter].map((material, i) => {
    const note = new THREE.Group();
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), material);
    head.scale.set(1.3, 0.95, 0.6);
    head.rotation.z = 0.35;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.44, 10), material);
    stem.position.set(0.12, 0.22, 0);
    const flag = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.055, 0.045), material);
    flag.position.set(0.19, 0.38, 0);
    flag.rotation.z = -0.65;
    for (const mesh of [head, stem, flag]) { mesh.castShadow = true; note.add(mesh); }
    note.userData.angle = [2.55, 3.55, 4.25, 2.0][i];
    scene.add(note);
    return note;
  });
  const starShape = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4;
    const radius = i % 2 ? 0.045 : 0.17;
    starShape[i ? 'lineTo' : 'moveTo'](Math.sin(angle) * radius, Math.cos(angle) * radius);
  }
  const starGeometry = new THREE.ExtrudeGeometry(starShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 });
  const sparkles = [[-1.05, 0.95, 1.1], [1.1, -0.7, 1.2], [-0.95, -1.05, 0.9]].map(([x, y, z], i) => {
    const sparkle = new THREE.Mesh(starGeometry, i === 1 ? butter : white);
    sparkle.position.set(x, y, z);
    scene.add(sparkle);
    return sparkle;
  });

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const noHover = window.matchMedia('(hover: none)');
  const TURN = Math.PI * 2;
  let hovered = false;
  let visible = false;
  let frame = 0;
  let start = 0;
  let last = 0;
  let pop = 0;
  let spin = 0;
  let turn = 0;
  let upright = 0;
  const aim = new THREE.Vector2();
  const look = new THREE.Vector2();
  const rest = new THREE.Vector2();
  const smooth = (x) => x * x * (3 - 2 * x);
  // pop 0 = logo pressed flat on the label and spinning with it; pop 1 = logo lifted out at a 3/4 angle.
  const place = (t) => {
    const p = smooth(pop);
    const drop = Math.min(1, t / 1.4);
    arm.rotation.z = 0.5 - (1 - (1 - drop) ** 3) * 0.42;
    record.rotation.z = turn;
    logo.position.set(look.x * 0.18 * p, p * (0.15 + look.y * 0.14) + Math.sin(t * 1.8) * 0.05 * p, -0.47 + p * 1.45);
    logo.scale.setScalar(0.33 + p * 0.45 + Math.sin(Math.PI * p) * 0.08);
    // The popped logo turns toward the pointer around a slight 3/4 resting angle that keeps its side visible.
    logo.rotation.set(p * (0.12 - look.y * 0.45), p * (-0.32 + look.x * 0.6) + Math.sin(t * 0.9) * 0.06 * p, spin * (1 - p) + upright * p);
    notes.forEach((note, i) => {
      const u = (t * 0.32 + i / notes.length) % 1;
      const radius = 0.7 + u * 0.6;
      note.position.set(Math.cos(note.userData.angle) * radius, Math.sin(note.userData.angle) * radius + u * 0.25, -0.45 + u * 1.2);
      note.rotation.set(0, Math.sin(t * 2 + i) * 0.5, Math.sin(t * 3 + i) * 0.3);
      note.scale.setScalar(Math.max(0.001, Math.sin(Math.PI * u)) * 0.95);
    });
    sparkles.forEach((sparkle, i) => {
      sparkle.scale.setScalar(Math.max(0.001, p * (0.6 + 0.4 * Math.sin(t * 4.2 + i * 2.1))));
      sparkle.rotation.z = t * 0.8 + i;
      sparkle.visible = p > 0.02;
    });
    renderer.render(scene, camera);
  };
  const resize = () => {
    const { width, height } = visual.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (motion.matches) { pop = 1; place(2); } else place((performance.now() - start) / 1000);
  };
  const tick = (now) => {
    if (!visible || document.hidden || motion.matches) { frame = 0; return; }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    pop += ((hovered || noHover.matches ? 1 : 0) - pop) * (1 - Math.exp(-dt * 5));
    look.lerp(hovered ? aim : rest, 1 - Math.exp(-dt * 6));
    turn -= dt * 0.9;
    spin -= dt * 0.9 * (1 - smooth(pop));
    place((now - start) / 1000);
    frame = requestAnimationFrame(tick);
  };
  const setHover = (value) => {
    // Lock the upright target on entry so the blend never jumps across a half turn.
    if (value && !hovered) upright = Math.round(spin / TURN) * TURN;
    hovered = value;
  };
  visual.addEventListener('pointerenter', (event) => { if (event.pointerType !== 'touch') setHover(true); });
  visual.addEventListener('pointerleave', () => setHover(false));
  visual.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const box = visual.getBoundingClientRect();
    aim.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2).clampScalar(-1, 1);
  });
  const sync = () => {
    const allowed = visible && !document.hidden && (!document.documentElement.classList.contains('intro-ready') || visual.closest('.intro-scene').classList.contains('is-about-visible'));
    if (!allowed) { cancelAnimationFrame(frame); frame = 0; return; }
    if (motion.matches) { cancelAnimationFrame(frame); frame = 0; pop = 1; place(2); }
    else if (!frame) { last = start = performance.now(); frame = requestAnimationFrame(tick); }
  };
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  observer.observe(visual);
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    frame = 0;
    visual.classList.remove('has-webgl');
    observer.disconnect();
  }, { once: true });
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', sync, { passive: true });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  resize();
  visual.classList.add('has-webgl');
}
