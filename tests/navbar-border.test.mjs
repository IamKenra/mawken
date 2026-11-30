import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../src/scripts/home.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const markup = readFileSync(new URL('../src/components/HomePage.astro', import.meta.url), 'utf8');
const navbarCode = source.slice(source.indexOf("const navbar ="), source.indexOf('function revealOnce'));

function setup(scrollY = 0, hasNavbar = true) {
  const classes = new Set();
  const listeners = {};
  const navbar = {
    classList: {
      toggle(name, enabled) {
        if (enabled) classes.add(name);
        else classes.delete(name);
      },
    },
  };
  const window = {
    scrollY,
    addEventListener(event, callback, options) {
      listeners[event] = { callback, options };
    },
  };
  runInNewContext(navbarCode, {
    window,
    document: { querySelector: () => hasNavbar ? navbar : null },
  });
  return { classes, listeners, window };
}

test('navbar card follows initial, scrolled, top, and restored positions', () => {
  const { classes, listeners, window } = setup();
  assert.equal(classes.has('is-scrolled'), false);
  assert.equal(listeners.scroll.options.passive, true);

  window.scrollY = 1;
  listeners.scroll.callback();
  assert.equal(classes.has('is-scrolled'), true);

  window.scrollY = 0;
  listeners.scroll.callback();
  assert.equal(classes.has('is-scrolled'), false);

  window.scrollY = 120;
  listeners.pageshow.callback();
  assert.equal(classes.has('is-scrolled'), true);
  assert.equal(setup(120).classes.has('is-scrolled'), true);

  assert.doesNotThrow(() => setup(0, false).listeners.scroll.callback());
});

test('one permanent navbar logo changes treatment without Hero reparenting', () => {
  assert.equal((markup.match(/class="brand-logo-image"/g) ?? []).length, 1);
  assert.equal((markup.match(/class="logo-dock"/g) ?? []).length, 1);
  assert.match(markup, /<nav[\s\S]*?<a class="logo-dock" href="#top"[\s\S]*?<Image[\s\S]*?src=\{logoBlue\}[\s\S]*?width=\{306\}[\s\S]*?height=\{204\}/);
  assert.doesNotMatch(markup, /data-moving-logo|data-hero-logo-slot|hero-logo-slot/);
  assert.doesNotMatch(source, /placeLogo|movingLogo|logoMoveId|is-logo-moving/);

  assert.match(css, /\.navbar \{[\s\S]*?overflow: visible;[\s\S]*?width 440ms cubic-bezier\(0\.22, 1, 0\.36, 1\)/);
  assert.match(css, /\.navbar\.is-scrolled \{[\s\S]*?width: min\(calc\(100% - 24px\), calc\(45\.81vw \+ 420\.32px\), 1080px\)[\s\S]*?overflow: hidden/);
  assert.match(css, /\.logo-dock \{[\s\S]*?width: 127px;[\s\S]*?padding-left: 24px;[\s\S]*?background: transparent/);
  assert.match(css, /\.brand-logo-image \{[\s\S]*?width: 102px;[\s\S]*?height: auto/);
  assert.match(css, /\.navbar\.is-scrolled \.logo-dock \{[\s\S]*?width: 100px;[\s\S]*?padding-left: 0;[\s\S]*?background: var\(--primary\)/);
  assert.match(css, /\.navbar\.is-scrolled \.brand-logo-image \{[\s\S]*?width: 68px;[\s\S]*?height: auto;[\s\S]*?filter: brightness\(0\) invert\(1\)/);
  assert.match(css, /@media \(max-width: 820px\) \{[\s\S]*?\.logo-dock \{[\s\S]*?width: 119px;[\s\S]*?padding-left: 16px;[\s\S]*?\.navbar\.is-scrolled \.logo-dock \{[\s\S]*?width: 82px;[\s\S]*?padding-left: 0/);
  assert.doesNotMatch(css, /\.hero-logo-slot|\.brand-logo-link|\.navbar\.is-logo-moving/);
});
