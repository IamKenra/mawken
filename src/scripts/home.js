import { animate } from 'motion/mini';
import { inView, scroll, stagger } from 'motion';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = window.matchMedia('(max-width: 820px)');
const seen = new WeakSet();
const navbar = document.querySelector('.navbar');

function updateNavbarCard() {
  navbar?.classList.toggle('is-scrolled', window.scrollY > 0);
}

updateNavbarCard();
window.addEventListener('scroll', updateNavbarCard, { passive: true });
window.addEventListener('pageshow', updateNavbarCard);

function revealOnce(selector, keyframes) {
  inView(selector, (element) => {
    if (seen.has(element)) return;
    seen.add(element);
    animate(element, keyframes, { duration: 0.5, delay: stagger(0.07), ease: 'easeOut' });
  }, { margin: '0px 0px -12% 0px' });
}

function setupParallax() {
  const distance = mobile.matches ? 0.3 : 1;

  document.querySelectorAll('[data-visual-parallax]').forEach((element) => {
    const direction = element.dataset.visualParallax === 'down' ? -1 : 1;
    const travel = 16 * direction * distance;
    const animation = animate(element, { y: [-travel, travel] }, { duration: 1, ease: 'linear' });
    scroll(animation, { target: element.closest('section') ?? element, offset: ['start end', 'end start'] });
  });
}

if (reduceMotion) {
  document.documentElement.classList.remove('motion-ready');
} else {
  animate('[data-motion="nav"]', { opacity: [0, 1], transform: ['translateY(-12px)', 'translateY(0)'] }, { duration: 0.45, ease: 'easeOut' });
  animate('[data-motion="hero-item"]', { opacity: [0, 1], transform: ['translateY(18px)', 'translateY(0)'] }, { duration: 0.55, delay: stagger(0.1), ease: 'easeOut' });
  animate('.hero-highlight-fill', { transform: ['scaleX(0)', 'scaleX(1)'] }, { duration: 0.5, delay: stagger(0.14, { startDelay: 0.24 }), ease: [0.22, 1, 0.36, 1] });
  animate('[data-motion="hero-star"]', { opacity: [0, 1], transform: ['scale(0) rotate(-36deg)', 'scale(1) rotate(0deg)'] }, { duration: 0.32, delay: 0.58, ease: 'easeOut' });
  animate('[data-motion="hero-digital-orbit"]', { opacity: [0, 1], transform: ['scale(0)', 'scale(1)'] }, { duration: 0.24, delay: stagger(0.09, { startDelay: 0.62 }), ease: 'easeOut' });

  setupParallax();

  revealOnce('[data-motion="section-item"]', { opacity: [0, 1], transform: ['translateY(20px)', 'translateY(0)'] });
  // Same stick-on motion as the About sticker, ending at its -9deg tilt.
  revealOnce('[data-motion="section-sticker"]', { opacity: [0, 1, 1], transform: ['translateY(-8px) rotate(-12deg) scale(1.02)', 'translateY(2px) rotate(-8deg) scale(0.98)', 'translateY(0) rotate(-9deg) scale(1)'] });
  revealOnce('[data-motion="section-cta"]', { opacity: [0, 1], transform: ['translateY(16px) scale(0.97)', 'translateY(0) scale(1)'] });
  revealOnce('[data-motion="footer"]', { opacity: [0, 1], transform: ['translateY(16px)', 'translateY(0)'] });

  let serviceCardsShown = false;
  let approachNotesShown = false;

  inView('[data-motion="service-card"]', () => {
    if (serviceCardsShown) return;
    serviceCardsShown = true;
    animate('[data-motion="service-card"]', { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0)'] }, { duration: 0.5, delay: stagger(0.08), ease: 'easeOut' });
  }, { margin: '0px 0px -10% 0px' });

  inView('[data-motion="approach-note"]', () => {
    if (approachNotesShown) return;
    approachNotesShown = true;
    animate('[data-motion="approach-note"]', { opacity: [0, 1], transform: ['translateX(-18px)', 'translateX(0)'] }, { duration: 0.45, delay: stagger(0.07), ease: 'easeOut' });
  }, { margin: '0px 0px -10% 0px' });
}

const logoCanvas = document.querySelector('.about-logo-canvas');
if (logoCanvas) {
  let logoMounted = false;
  const mountLogo = () => {
    if (logoMounted) return;
    logoMounted = true;
    logoObserver.disconnect();
    import('./about-logo.js').then(({ mountAboutLogo }) => mountAboutLogo(logoCanvas)).catch(() => {
      // Static logo remains visible when WebGL or image loading fails.
    });
  };
  const logoObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) mountLogo();
  }, { rootMargin: '300px' });
  logoObserver.observe(logoCanvas);
  // With the intro, the first mount (about 0.5s of WebGL setup) would land mid-scroll as About reveals and drop
  // frames; mount on idle after load instead.
  window.addEventListener('load', () => {
    if (!document.documentElement.classList.contains('intro-ready')) return;
    (window.requestIdleCallback ?? ((callback) => window.setTimeout(callback, 300)))(mountLogo);
  }, { once: true });
}

const introScene = document.querySelector('[data-intro-scene]');
const introHero = document.querySelector('[data-motion="intro-hero"]');
const introCard = document.querySelector('[data-motion="intro-card"]');
const introMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const tabletPortrait = window.matchMedia('(min-width: 600px) and (max-width: 1100px) and (orientation: portrait)');
const servicesCover = document.querySelector('.services-cover');
// Share of the viewport height scrolled to reveal About; the scene height in global.css adds the hold after it.
const REVEAL_SCROLL = 0.35;
// Viewport heights the cover top has passed the viewport top when the last service card is in (1.65 progress in global.css).
const SERVICES_REVEALED = 0.65;
let introEnabled = false;
let coverEnabled = false;
let introCardTop = 0;
const clamp01 = (value) => Math.min(Math.max(value, 0), 1);

function updateIntro() {
  if (!introEnabled) return;

  const height = window.innerHeight;
  const reveal = Math.ceil(height * REVEAL_SCROLL);
  const distance = Math.max(0, -introScene.getBoundingClientRect().top);
  // Positions come from scroll, not timed transitions, so the reveal keeps the visitor's speed in both directions.
  // The wash leads; the card follows from just below the fold and eases into place.
  const washProgress = clamp01(distance / (reveal * 0.6));
  const cardProgress = clamp01((distance - reveal * 0.15) / (reveal * 0.85));
  const aboutVisible = distance >= reveal;
  introScene.style.setProperty('--intro-wash-y', `${(1 - washProgress) * height}px`);
  introScene.style.setProperty('--intro-card-y', `${(1 - cardProgress) ** 2 * (height - introCardTop)}px`);
  introScene.classList.toggle('is-about-visible', cardProgress > 0);
  if (aboutVisible) introScene.classList.add('is-about-settled');

  introHero.inert = cardProgress > 0;
  // The card's CTA sits at its bottom, so the card goes inert as soon as Services rises over that edge.
  // Layout offsets, not the bounding box, so the reveal transform in flight does not count as covered.
  const cardBottom = introCard.offsetParent.getBoundingClientRect().top + introCard.offsetTop + introCard.offsetHeight;
  const coverTop = coverEnabled ? servicesCover.getBoundingClientRect().top : Infinity;
  introCard.inert = !aboutVisible || coverTop < cardBottom;
  // Viewport heights scrolled since the cover entered: 1 when it reaches the top; global.css stages the Services reveal on it.
  if (coverEnabled) servicesCover.style.setProperty('--services-progress', `${(height - coverTop) / height}`);
}

function configureIntro() {
  if (!introScene || !introHero || !introCard) return;

  document.documentElement.classList.remove('intro-ready');
  const height = window.innerHeight;
  const cardTop = Math.max(148, Math.min(height * 0.17, 180));
  const cardBottom = Math.max(172, Math.min(height * 0.21, 210));
  const cardHeight = introCard.offsetHeight;
  const top = Math.max(tabletPortrait.matches ? 120 : cardTop, (height - cardHeight) / 2);
  introEnabled = introMotion.matches && introHero.offsetHeight + (height <= 700 ? 64 : 0) <= height;
  // The cover needs the whole card on screen while the stage is pinned; taller cards keep the static blue edge.
  coverEnabled = introEnabled && Boolean(servicesCover) && top + cardHeight <= height;
  introCardTop = top;
  introScene.style.setProperty('--intro-card-top', `${top}px`);
  // Whole pixels keep the stage and the Services cover margin aligned without a half-pixel seam.
  // Set on the root so the Services cover, a sibling of the scene, can pull itself up by the same height.
  document.documentElement.style.setProperty('--intro-stage-height', `${Math.ceil(Math.max(height, top + cardHeight + cardBottom))}px`);
  document.documentElement.classList.toggle('intro-ready', introEnabled);
  document.documentElement.classList.toggle('cover-ready', coverEnabled);
  if (introEnabled) updateIntro();
  else {
    introScene.classList.remove('is-about-visible', 'is-about-settled');
    introScene.style.removeProperty('--intro-wash-y');
    introScene.style.removeProperty('--intro-card-y');
    introHero.inert = false;
    introCard.inert = false;
  }
}

// About and Services are revealed by scroll position, so their links land where the reveal is complete, not at the element top.
function revealedTop(hash) {
  if (hash === '#about' && introEnabled) return window.scrollY + introScene.getBoundingClientRect().top + Math.ceil(window.innerHeight * REVEAL_SCROLL);
  if (hash === '#services' && coverEnabled) return window.scrollY + servicesCover.getBoundingClientRect().top + Math.ceil(window.innerHeight * SERVICES_REVEALED);
  return null;
}

function navigateToReveal() {
  const top = revealedTop(window.location.hash);
  if (top === null) return false;
  window.scrollTo({ top, behavior: 'instant' });
  updateIntro();
  return true;
}

// Snap only after scrolling has stopped: intercepting a gesture fights trackpad momentum (only its first event is cancelable).
let lastScrollY = window.scrollY;
let scrollingDown = true;
let gliding = false;

// Native smooth scroll peaks near 4x its average speed, which feels like a lurch over the long Services zone.
// easeInOutSine peaks near 1.6x, and the time grows with the distance so both zones glide at a similar pace.
function glideTo(target) {
  const from = window.scrollY;
  // No cap: tall viewports have longer zones, and a fixed ceiling would rush the cover, title, and cards past.
  const duration = 300 + Math.abs(target - from) * 0.5;
  let startTime;
  let expected = from;
  gliding = true;
  const step = (now) => {
    // Any visitor scroll moves scrollY away from the last value set here, so the glide hands control back.
    if (Math.abs(window.scrollY - expected) > 2) {
      gliding = false;
      return;
    }
    startTime ??= now;
    const t = Math.min((now - startTime) / duration, 1);
    expected = Math.round(from + (target - from) * (1 - Math.cos(Math.PI * t)) / 2);
    window.scrollTo({ top: expected, behavior: 'instant' });
    if (t < 1) requestAnimationFrame(step);
    else gliding = false;
  };
  requestAnimationFrame(step);
}

function snapAfterScroll() {
  if (!introEnabled || gliding) return;
  const y = window.scrollY;

  const zones = [[window.scrollY + introScene.getBoundingClientRect().top, revealedTop('#about')]];
  // Zone B starts when the wave above the cover, not the cover itself, reaches the fold, so snapping back to About shows none of Services.
  if (coverEnabled) zones.push([Math.floor(window.scrollY + servicesCover.querySelector('.liquid-edge').getBoundingClientRect().top - window.innerHeight), revealedTop('#services')]);
  // 1px margins: a glide that just landed on a fractional endpoint must not count as inside the zone.
  const zone = zones.find(([start, end]) => y > start + 1 && y < end - 1);
  if (zone) {
    const [start, end] = zone;
    // Down: past 20% commits to the next section. Up: below 80% commits to the previous one.
    glideTo((y - start) / (end - start) > (scrollingDown ? 0.2 : 0.8) ? end : start);
  }
}

let scrollTimer;
window.addEventListener('scroll', () => {
  // Direction of the last movement: programmatic jumps do not always fire scrollend, so a settled position can go stale.
  if (window.scrollY !== lastScrollY) scrollingDown = window.scrollY > lastScrollY;
  lastScrollY = window.scrollY;
  if ('onscrollend' in window) return;
  window.clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(snapAfterScroll, 150);
}, { passive: true });
if ('onscrollend' in window) window.addEventListener('scrollend', snapAfterScroll);

configureIntro();
window.addEventListener('scroll', updateIntro, { passive: true });
window.addEventListener('resize', configureIntro);
introMotion.addEventListener('change', configureIntro);
window.addEventListener('pageshow', () => {
  configureIntro();
  navigateToReveal();
});
function navigateToHashAfterLoad() {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    // intro-ready grows the scene after the browser's initial anchor jump, so later anchors need one corrected jump.
    if (!navigateToReveal() && introEnabled) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }));
}

if (document.readyState === 'complete') navigateToHashAfterLoad();
else window.addEventListener('load', navigateToHashAfterLoad, { once: true });
window.addEventListener('hashchange', navigateToReveal);
document.querySelectorAll('a[href="#about"], a[href="#services"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const hash = link.getAttribute('href');
    if (revealedTop(hash) === null || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);
    navigateToReveal();
    const target = hash === '#about' ? introCard : document.getElementById('services');
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
});
navigateToReveal();

window.clearTimeout(window.__mawkenMotionFallback);
