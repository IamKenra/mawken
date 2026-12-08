import { animate } from 'motion/mini';
import { inView, scroll, stagger } from 'motion';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = window.matchMedia('(max-width: 820px)');
const toggle = document.querySelector('[data-language-toggle]');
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

toggle?.addEventListener('click', (event) => {
  if (reduceMotion) return;

  event.preventDefault();
  toggle.classList.add('is-switching');

  window.setTimeout(() => {
    window.location.href = toggle.href;
  }, 190);
});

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
  revealOnce('[data-motion="section-cta"]', { opacity: [0, 1], transform: ['translateY(16px) scale(0.97)', 'translateY(0) scale(1)'] });
  revealOnce('[data-motion="footer"]', { opacity: [0, 1], transform: ['translateY(16px)', 'translateY(0)'] });

  let serviceCardsShown = false;
  let transformationStepsShown = false;
  let approachNotesShown = false;

  inView('[data-motion="service-card"]', () => {
    if (serviceCardsShown) return;
    serviceCardsShown = true;
    animate('[data-motion="service-card"]', { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0)'] }, { duration: 0.5, delay: stagger(0.08), ease: 'easeOut' });
  }, { margin: '0px 0px -10% 0px' });

  inView('[data-motion="transformation-step"]', () => {
    if (transformationStepsShown) return;
    transformationStepsShown = true;
    animate('[data-motion="transformation-step"]', { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0)'] }, { duration: 0.5, delay: stagger(0.07), ease: 'easeOut' });
  }, { margin: '0px 0px -10% 0px' });

  inView('[data-motion="approach-note"]', () => {
    if (approachNotesShown) return;
    approachNotesShown = true;
    animate('[data-motion="approach-note"]', { opacity: [0, 1], transform: ['translateX(-18px)', 'translateX(0)'] }, { duration: 0.45, delay: stagger(0.07), ease: 'easeOut' });
  }, { margin: '0px 0px -10% 0px' });
}

const introScene = document.querySelector('[data-intro-scene]');
const introHero = document.querySelector('[data-motion="intro-hero"]');
const introCard = document.querySelector('[data-motion="intro-card"]');
const introMotion = window.matchMedia('(min-height: 701px) and (prefers-reduced-motion: no-preference)');
let introEnabled = false;
let aboutVisible = false;

function setIntroState(visible) {
  aboutVisible = visible;
  introScene.classList.add('is-about-animating');
  introScene.classList.toggle('is-about-visible', visible);
  introHero.inert = visible;
  introCard.inert = !visible;
}

function updateIntro() {
  if (!introEnabled) return;

  const distance = Math.max(0, -introScene.getBoundingClientRect().top);
  const completionPoint = Math.ceil(window.innerHeight * 0.5);
  const reversePoint = Math.ceil(window.innerHeight * 0.4);
  const washProgress = Math.min(distance / completionPoint, 1) * 0.5;
  introScene.style.setProperty('--intro-wash-y', `${(1 - washProgress) * 100}%`);

  if (!aboutVisible && distance >= completionPoint) setIntroState(true);
  else if (aboutVisible && distance <= reversePoint + 1) setIntroState(false);

  introHero.inert = aboutVisible;
  introCard.inert = !aboutVisible;
}

function configureIntro() {
  if (!introScene || !introHero || !introCard) return;

  document.documentElement.classList.remove('intro-ready');
  // Keep overflowing Hero content in normal flow rather than clipping it inside a sticky stage.
  introEnabled = introMotion.matches && introHero.offsetHeight <= window.innerHeight;
  document.documentElement.classList.toggle('intro-ready', introEnabled);
  if (introEnabled) updateIntro();
  else {
    aboutVisible = false;
    introScene.classList.remove('is-about-visible', 'is-about-animating');
    introScene.style.removeProperty('--intro-wash-y');
    introHero.inert = false;
    introCard.inert = false;
  }
}

function navigateToAbout() {
  if (!introEnabled || window.location.hash !== '#about') return;

  const top = window.scrollY + introScene.getBoundingClientRect().top + window.innerHeight * 0.5;
  window.scrollTo({ top, behavior: 'instant' });
  updateIntro();
}

configureIntro();
window.addEventListener('scroll', updateIntro, { passive: true });
window.addEventListener('resize', configureIntro);
introMotion.addEventListener('change', configureIntro);
introCard?.addEventListener('transitionend', (event) => {
  if (event.target === introCard && event.propertyName === 'transform') introScene.classList.remove('is-about-animating');
});
window.addEventListener('pageshow', () => {
  configureIntro();
  navigateToAbout();
});
function navigateToAboutAfterLoad() {
  requestAnimationFrame(() => requestAnimationFrame(navigateToAbout));
}

if (document.readyState === 'complete') navigateToAboutAfterLoad();
else window.addEventListener('load', navigateToAboutAfterLoad, { once: true });
window.addEventListener('hashchange', navigateToAbout);
document.querySelectorAll('a[href="#about"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!introEnabled || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (window.location.hash !== '#about') window.history.pushState(null, '', '#about');
    navigateToAbout();
    introCard.setAttribute('tabindex', '-1');
    introCard.focus({ preventScroll: true });
  });
});
navigateToAbout();

window.clearTimeout(window.__mawkenMotionFallback);
