# Development verification

## Current scope

Existing verification covers permanent-navbar logo rework, text-only Hero, responsive navbar states, and Hero–About transition regression. Tested static production output through Astro preview with headless Chrome 156.

Narrative structure refactor now has an initial semantic DOM implementation. Future verification must cover the transformation-story structure, shared normalized progress, optional vanilla Three.js layer, WebGL failure fallback, reduced-motion states, default English route `/`, compatibility route `/en/`, Indonesian route `/id/`, and mobile performance.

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
- Hero contains centered original headline, supporting copy, and actions only. `Creative` and `Digital` use their original highlighted treatments with star and pixel ornaments. No logo or replacement visual is rendered there.
- Hero composition remains vertically centered across checked viewports.
- After Hero restoration, static build output contains `hero-highlight-brand`, `hero-highlight-digital`, and original highlight structure on `/`, `/en/`, and `/id/`.
- Hero copy verification must confirm Brand to Market Studio positioning appears on all three routes without changing layout or motion timing.
- Hero calibration on 2026-12-08: heading width `18ch`, brand highlight `0.9em` at `560px` and below; the brand phrase stays on one line.
- Hero box follow-up: `.hero-highlight-brand` uses increased horizontal padding and `1` line-height. The Digital fill remains present, while two outer pixel boxes use smooth orbit easing. No inner bouncing box remains. Browser verification for this latest revision is still pending.
- Headless Chrome production preview checked `/` at `1440×900`, `820×900`, `390×844`, and `320×740`. Screenshots inspected: `/tmp/mawken-candidate-1440.png`, `/tmp/mawken-candidate-820.png`, `/tmp/mawken-candidate-390.png`, `/tmp/mawken-candidate-320.png`. At all widths document scroll width equaled viewport width, and heading/highlight bounds stayed inside the viewport. Reduced-motion measurements were also taken.
- Browser screenshots exposed a separate existing mobile navbar issue: links are cramped/overlap at `390px` and `320px`. Navbar rework remains outside this Hero typography fix.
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

## Planned verification for narrative refactor

- `npm run build` after each non-trivial implementation stage.
- Both `/` and `/en/` at desktop, tablet, and narrow mobile widths.
- Navigation anchors, direct fragments, keyboard focus, heading order, readable chapter copy, and minimum `44px` targets.
- Normal scroll behavior without scroll hijacking.
- Shared progress synchronization between chapter DOM and visual state.
- Reduced-motion static story with no required animation.
- WebGL initialization failure, asset-loading failure, and static fallback.
- Horizontal overflow, loading behavior, console errors, and uncaught exceptions.
- Network payload, decode, GPU, memory, and battery behavior before final GLB integration.
- iPhone Safari, mid-range Android, slow network, and save-data behavior where available.

## Not checked

- Physical devices, Safari/Firefox, screen-reader use, native 200% browser zoom, real email delivery, or production hosting for the current implementation.
- Narrative greybox, normalized scene progress, Three.js runtime, WebGL fallback, and final 3D asset; these are not implemented yet. Initial bilingual narrative copy and Approach structure are implemented but still need content and browser review.
- Production contact channel, photography approval/credits, and font licensing remain open in `_note/PROJECT_MEMORY.md`.
