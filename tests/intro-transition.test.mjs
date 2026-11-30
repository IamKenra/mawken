import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../src/scripts/home.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const code = source.slice(source.indexOf('const introScene ='), source.indexOf('window.clearTimeout'));

test('intro scrubs the wash halfway, then completes with viewport thresholds and accessible fallbacks', () => {
  const classes = new Set();
  const rootClasses = new Set();
  const properties = new Map();
  const listeners = {};
  let distance = 0;
  const scene = {
    getBoundingClientRect: () => ({ top: -distance }),
    classList: {
      add: (...names) => names.forEach(name => classes.add(name)),
      toggle: (name, enabled) => enabled ? classes.add(name) : classes.delete(name),
      remove: (...names) => names.forEach(name => classes.delete(name)),
    },
    style: {
      setProperty: (name, value) => properties.set(name, value),
      removeProperty: name => properties.delete(name),
    },
  };
  const hero = { offsetHeight: 800, inert: false };
  const card = { inert: false, setAttribute() {}, focus() {}, addEventListener() {} };
  const media = { matches: true, addEventListener: (_name, callback) => { listeners.media = callback; } };
  const window = {
    innerHeight: 900, scrollY: 0, location: { hash: '' },
    matchMedia: () => media,
    addEventListener: (name, callback) => { listeners[name] = callback; },
    scrollTo: ({ top }) => { window.scrollY = top; distance = top; },
  };
  runInNewContext(code, {
    window,
    document: {
      querySelector: selector => selector.includes('scene') ? scene : selector.includes('hero') ? hero : card,
      querySelectorAll: () => [],
      documentElement: { classList: {
        remove: name => rootClasses.delete(name),
        toggle: (name, enabled) => enabled ? rootClasses.add(name) : rootClasses.delete(name),
      } },
    },
  });
  assert.equal(card.inert, true);
  assert.equal(properties.get('--intro-wash-y'), '100%');
  distance = 225;
  listeners.scroll();
  assert.equal(properties.get('--intro-wash-y'), '75%');
  assert.equal(classes.has('is-about-visible'), false);
  distance = 450;
  listeners.scroll();
  assert.equal(properties.get('--intro-wash-y'), '50%');
  assert.equal(classes.has('is-about-visible'), true);
  assert.equal(hero.inert, true);
  assert.equal(card.inert, false);
  assert.equal(hero.style, undefined);
  distance = 400;
  listeners.scroll();
  assert.equal(classes.has('is-about-visible'), true);
  distance = 360;
  listeners.scroll();
  assert.equal(classes.has('is-about-visible'), false);
  window.scrollY = distance;
  window.location.hash = '#about';
  listeners.hashchange();
  assert.equal(distance, 450);
  assert.equal(classes.has('is-about-visible'), true);
  media.matches = false;
  listeners.media();
  assert.equal(rootClasses.has('intro-ready'), false);
  assert.equal(properties.has('--intro-wash-y'), false);
  assert.equal(hero.inert, false);
  assert.equal(card.inert, false);
  media.matches = true;
  hero.offsetHeight = 1000;
  listeners.resize();
  assert.equal(rootClasses.has('intro-ready'), false);
  hero.offsetHeight = 800;
  listeners.resize();
  assert.equal(rootClasses.has('intro-ready'), true);
});

test('intro CSS smooths the scrub handoff and keeps About visible before release', () => {
  assert.match(css, /html\.intro-ready \.intro-scene \{\s*height: 205svh;/);
  assert.match(css, /html\.intro-ready \.intro-wash \{[\s\S]*?transition: transform 140ms cubic-bezier\(0\.2, 0\.65, 0\.3, 1\)/);
  assert.match(css, /\.is-about-animating \.intro-about \{[\s\S]*?transform 760ms cubic-bezier\(0\.16, 1, 0\.3, 1\)/);
});
