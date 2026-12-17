import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export async function mountAboutLogo(canvas) {
  const visual = canvas.closest('.about-visual');
  const { scene: model } = await new GLTFLoader().loadAsync('/models/about-logo.glb');
  const part = (name) => {
    const node = model.getObjectByName(name);
    if (!node) throw new Error(`Missing About model part: ${name}`);
    return node;
  };
  const record = part('Record');
  const arm = part('Arm');
  const logo = part('Logo');
  const noteAngles = [2.55, 3.55, 4.25, 2.0];
  const notes = noteAngles.map((_, i) => part(`Note${i + 1}`));
  const sparkles = ['Sparkle1', 'Sparkle2', 'Sparkle3'].map(part);

  record.traverse((node) => {
    if (!node.isMesh) return;
    node.receiveShadow = true;
    if (node.material.map) node.material.map.anisotropy = 4;
  });
  for (const group of [logo, arm, ...notes]) {
    group.traverse((node) => {
      if (!node.isMesh) return;
      node.castShadow = true;
      node.receiveShadow = group === logo;
    });
  }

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

  scene.add(model);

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
      const angle = noteAngles[i];
      const u = (t * 0.32 + i / notes.length) % 1;
      const radius = 0.7 + u * 0.6;
      note.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius + u * 0.25, -0.45 + u * 1.2);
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
    visible = false;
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
