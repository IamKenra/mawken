import assert from 'node:assert/strict';

const video = Object.assign(new EventTarget(), {
  canPlayType: () => 'probably', load() {}, querySelector: () => null,
  currentTime: 0, readyState: 0,
});
const classes = new Set();
const visual = { dataset: {}, classList: { add: name => classes.add(name), remove: name => classes.delete(name) } };
const story = {
  dataset: { steps: JSON.stringify(Array(4).fill({ title: '', text: '' })) },
  querySelector: selector => selector === 'video' ? video : visual,
  querySelectorAll: () => [],
  getBoundingClientRect: () => ({ top: 136 - progress * 1000, height: 1580, bottom: 1716 - progress * 1000 }),
};
const section = { classList: { toggle() {} }, querySelector: () => ({}) };
const motion = Object.assign(new EventTarget(), { matches: false });
let progress = 0;
let update;
const events = new EventTarget();
Object.assign(globalThis, {
  document: { querySelector: selector => selector === '.approach-story' ? story : section, addEventListener() {} },
  HTMLMediaElement: { HAVE_METADATA: 1, HAVE_CURRENT_DATA: 2 },
  matchMedia: query => query.includes('reduced-motion') ? motion : { matches: true, addEventListener() {} },
  IntersectionObserver: class { observe() {} }, innerHeight: 1000,
  addEventListener: events.addEventListener.bind(events),
  requestAnimationFrame: fn => { update = fn; return 1; },
});
await import('./approach.js');
const ready = () => classes.has('is-ready');
const scroll = value => {
  progress = value;
  events.dispatchEvent(new Event('scroll'));
  update();
};
update();
assert.equal(ready(), false);
video.readyState = 2;
video.dispatchEvent(new Event('loadeddata'));
update();
assert.equal(ready(), true);
scroll(2.5 / 2.6 / 4);
assert.equal(video.currentTime, 2.5);
assert.equal(ready(), true);
scroll(1);
scroll(0.5);
assert.equal(video.currentTime, 2.5);
video.dispatchEvent(new Event('seeked'));
assert.equal(video.currentTime, 7.6);
assert.equal(ready(), true);
video.dispatchEvent(new Event('seeked'));
motion.matches = true;
motion.dispatchEvent(new Event('change'));
assert.equal(ready(), false);
motion.matches = false;
motion.dispatchEvent(new Event('change'));
update();
assert.equal(ready(), true);
video.dispatchEvent(new Event('error'));
scroll(1);
video.dispatchEvent(new Event('seeked'));
assert.equal(ready(), false);
assert.equal(visual.dataset.stage, '0');
console.log('Approach video: initial load, queued seeks, reduced motion and failure pass.');
