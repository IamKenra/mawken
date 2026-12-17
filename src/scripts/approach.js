import { approachState } from './approach-progress.js';

const story = document.querySelector('.approach-story');
const section = document.querySelector('#approach');
const visual = story?.querySelector('.approach-product-stage');
const video = story?.querySelector('video');
const title = section?.querySelector('#approach-title');
const copy = section?.querySelector('.approach-intro > h2 + p');
const concept = section?.querySelector('.approach-concept');
const steps = story ? JSON.parse(story.dataset.steps) : [];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width: 821px) and (min-height: 46rem)');
let frame = 0;
let target = 0;
let seeking = false;
let loaded = false;
let failed = !video?.canPlayType('video/webm; codecs="vp9"');
let lastStage = -1;

function seek() {
  if (failed || seeking || video.readyState < HTMLMediaElement.HAVE_METADATA || !desktop.matches || motion.matches) return;
  if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) visual.classList.add('is-ready');
  if (Math.abs(video.currentTime - target) < 1 / 60) return;
  seeking = true;
  try { video.currentTime = target; } catch { fail(); }
}

function update() {
  frame = 0;
  if (!story || failed || !desktop.matches || motion.matches) return;
  const box = story.getBoundingClientRect();
  const state = approachState((136 - box.top) / Math.max(1, box.height - innerHeight * 0.58));
  target = state.time;
  if (state.stage !== lastStage) {
    lastStage = state.stage;
    title.textContent = steps[state.stage].title;
    copy.textContent = steps[state.stage].text;
    visual.dataset.stage = state.stage;
    concept.hidden = state.stage !== 2;
    story.querySelectorAll('[data-step]').forEach((step, index) => {
      step.classList.toggle('is-current', index === state.stage);
    });
  }
  if (!document.hidden && box.bottom > 0 && box.top < innerHeight) seek();
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(update);
}
function fail() {
  failed = true;
  syncMode();
}
function loadVideo() {
  if (loaded || failed || !desktop.matches || motion.matches) return;
  const box = story.getBoundingClientRect();
  if (box.top > innerHeight + 250 || box.bottom < -250) return;
  loaded = true;
  video.preload = 'auto';
  video.load();
}
function syncMode() {
  const active = desktop.matches && !motion.matches && !failed;
  section.classList.toggle('approach-enhanced', active);
  if (active) {
    loadVideo();
    schedule();
  } else {
    visual.classList.remove('is-ready');
    title.textContent = steps[0].title;
    copy.textContent = steps[0].text;
    visual.dataset.stage = '0';
    concept.hidden = true;
    lastStage = -1;
  }
}
if (story) {
  video.addEventListener('loadedmetadata', schedule);
  video.addEventListener('loadeddata', schedule);
  video.addEventListener('canplay', schedule);
  video.addEventListener('seeked', () => {
    seeking = false;
    seek();
  });
  video.addEventListener('error', fail);
  video.querySelector('source')?.addEventListener('error', fail);
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { loadVideo(); schedule(); }
  }, { rootMargin: '250px' });
  observer.observe(story);
  syncMode();
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', syncMode);
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', syncMode);
  desktop.addEventListener('change', syncMode);
  addEventListener('pageshow', schedule);
}
