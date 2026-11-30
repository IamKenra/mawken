# Development verification

## Current scope

Verification of permanent-navbar logo rework, text-only Hero, responsive navbar states, and regression coverage for Hero–About transition. Tested static production output through Astro preview with headless Chrome 156.

## Commands and results

- `node --test tests/*.test.mjs`: 4 tests passed.
- `npm run build`: exit code 0; `/` and `/en/` built successfully.
- Astro diagnostics: 0 errors, 0 warnings, one existing hint for the JSON-LD script in `src/layouts/BaseLayout.astro`.
- Focused headless-browser suites checked navbar states, responsive geometry, Hero composition, keyboard focus, reduced motion, About anchors, overflow, console errors, and JavaScript exceptions.

## Navbar and Hero results

Both `/` and `/en/` passed at `1440×900`, `1024×768`, `820×900`, `560×800`, `390×844`, and `320×740`.

- Exactly one `logo_blue.png` image and one accessible home link are rendered.
- Logo remains permanently inside `.logo-dock`; it is never duplicated or moved into the Hero.
- Top state: transparent navbar card, border, divider, shadow, and dock background; logo remains blue.
- Scrolled state: white card, `#bfc1b1` line, offset shadow, Primary-blue dock, and white-filtered logo.
- Returning to the top restores the transparent state and blue logo without DOM reparenting.
- Navbar remains fixed and reserves no document-flow height.
- Desktop navbar narrows on scroll; widths at `820px` and below retain available width to protect navigation fit.
- Source asset is `src/assets/logo_blue.png` (`1537×1023`, RGBA). Final HTML references an Astro-generated `306×204` WebP, not the former low-resolution `68×43` output.
- Transparent top-state logo computes to `102×68px`, 150% of docked width while retaining the source aspect ratio. Desktop link area is `127×70px` with `24px` left padding; at `820px` and below it is `119×70px` with `16px` left padding.
- Top-state navbar uses `overflow: visible`; bounding-box checks confirm the full logo stays visible and is not clipped.
- Scrolled logo returns to `68×45.3px`; dock link measures `100×70px` on desktop and `82×70px` at `820px` and below, with `0px` left padding. Scrolled card uses `overflow: hidden` to preserve its rounded edge.
- Navbar links remain at least `44×44px`.
- Hero contains centered headline, supporting copy, and actions only. No logo or replacement visual is rendered there.
- Hero composition remains vertically centered across checked viewports.
- No horizontal overflow was observed.

## Interaction and accessibility results

- Permanent logo is the first keyboard-focusable control and shows a visible focus outline.
- Navbar About link opens `#about`, completes the overlay, moves focus to the About card, and applies correct inert states.
- Indonesian and English About anchors passed.
- Reduced motion keeps normal document flow accessible and changes navbar logo treatment without moving the element.
- No uncaught JavaScript exceptions or `console.error` occurred during browser checks.

## Hero–About regression

Existing two-phase transition remains intact:

- Primary wash follows scroll to the 50% handoff.
- About completes automatically after the handoff.
- Reverse threshold and deep-link behavior remain covered by repository tests.
- About anchor/focus and reduced-motion browser regressions passed after navbar rework.

## Visual inspection

Desktop and mobile screenshots were inspected for top and scrolled navbar states:

- `/tmp/mawken-logo-hd-1440-top.png`
- `/tmp/mawken-logo-hd-1440-scrolled.png`
- `/tmp/mawken-logo-hd-390-top.png`
- `/tmp/mawken-logo-hd-390-scrolled.png`

## Not checked

- Physical devices, Safari/Firefox, screen-reader use, native 200% browser zoom, real email delivery, or production hosting.
- Production contact channel, photography approval/credits, and font licensing remain open in `PROJECT_MEMORY.md`.
