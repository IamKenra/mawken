# Development verification

## Current scope

Existing verification covers permanent-navbar logo rework, text-only Hero, responsive navbar states, and Hero–About transition regression. Latest About refinement changes the overlay trigger to 25%, reverse threshold to 20%, and adds a local Seventies About sticker with scroll-triggered entrance. Focused label browser verification is recorded below; full interaction verification for the trigger change remains pending.

Narrative structure refactor now has an initial semantic DOM implementation. Future verification must cover the transformation-story structure, shared normalized progress, optional vanilla Three.js layer, WebGL failure fallback, reduced-motion states, English routes `/` and `/en/`, and mobile performance.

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
- Before Indonesian mode removal, static build output contained `hero-highlight-brand`, `hero-highlight-digital`, and original highlight structure on `/`, `/en/`, and `/id/`.
- Current Hero copy and headline were checked in English on `/` and `/en/`; full Hero motion timing was not rechecked.
- Hero calibration on 2026-12-08: heading width `18ch`, brand highlight `0.9em` at `560px` and below; the brand phrase stays on one line.
- Hero box follow-up: `.hero-highlight-brand` uses increased horizontal padding and `1` line-height. The Digital fill remains present, while two outer pixel boxes use smooth orbit easing. No inner bouncing box remains. Browser verification for this latest revision is still pending.
- Headless Chrome production preview checked `/` at `1440×900`, `820×900`, `390×844`, and `320×740`. Screenshots inspected: `/tmp/mawken-candidate-1440.png`, `/tmp/mawken-candidate-820.png`, `/tmp/mawken-candidate-390.png`, `/tmp/mawken-candidate-320.png`. At all widths document scroll width equaled viewport width, and heading/highlight bounds stayed inside the viewport. Reduced-motion measurements were also taken.
- Browser screenshots exposed a separate existing mobile navbar issue: links are cramped/overlap at `390px` and `320px`. Navbar rework remains outside this Hero typography fix.
- No horizontal overflow was observed.

## Interaction and accessibility results

- Permanent logo is the first keyboard-focusable control and shows a visible focus outline.
- Navbar About link opens `#about`, completes the overlay, moves focus to the About card, and applies correct inert states.
- Indonesian and English About anchors passed in earlier builds; `/id/` is now removed, and both current English routes were checked.
- Reduced motion keeps normal document flow accessible and changes navbar logo treatment without moving the element.
- No uncaught JavaScript exceptions or `console.error` occurred during browser checks.

## Hero–About regression

Existing two-phase transition remains intact:

- Primary wash follows scroll to the 50% handoff.
- About completes automatically after the 25% trigger.
- Reverse threshold is 20%; deep-link behavior remains covered by prior browser checks, but this threshold change needs a fresh focused run.
- About sticker uses local `src/assets/FontsFree-Net-ss1.ttf` through `@font-face` and animates when `.is-about-settled` is applied.
- About anchor/focus and reduced-motion browser regressions passed in earlier runs; the new sticker entrance and CTA focus were checked separately below, but full trigger-timing regression was not repeated.

## About label typography follow-up

- `npm run build`: exit 0, 0 errors, 0 warnings, one existing Astro hint in `src/layouts/BaseLayout.astro`.
- Chrome 158 against static `dist/`: initial typography follow-up checked `/`, `/en/`, and `/id/` at widths `320`, `390`, `820`, and `1440px`, both motion enabled and reduced (24 checks). Initial `1px` stroke and minimum `22.7px` title gap passed. A further pass increased size, tilt, stroke, and title spacing; `npm run build` again exited 0 (0 errors, 0 warnings, 1 existing hint). The same 24 browser states passed: computed white fill, `2px` Ink stroke `rgb(52, 59, 27)`, font `25.6–41.6px`, and minimum `28.9px` title gap. Label stayed inside the left side of the card with no page overflow.
- Final CSS uses `paint-order: stroke fill`, rendering the white interior after the `2px` outline rather than letting the outline cover narrow letterforms. `npm run build` passed again (0 errors, 0 warnings, 1 existing hint). Chrome 158 screenshots `/tmp/mawken-about-after-0.png` and `/tmp/mawken-about-after-1.png` were inspected for all 24 combinations of route (`/`, `/en/`, `/id/`), width (`320`, `390`, `820`, `1440px`), and normal/reduced motion: white interiors and dark outlines visible, no label/title collision or page overflow. Additional `/id/` screenshots `/tmp/mawken-about-phases-{320,390,820,1440}.png` cover 0.35s, 0.79s, 0.98s, and 1.4s after triggering the overlay; during visible animation the smallest label/title bounding-box gap was `28.8px`. At 0.35s and 0.79s the label is intentionally hidden until the overlay settles.
- Contrast checker measured Ink stroke against Butter card at `9.39:1`; this alone does not establish white interior contrast. Screenshot inspection verifies fill visibility in Chrome, not WCAG conformance of this decorative lettering across browsers.
- Existing Hero and About interaction logic were unchanged; full keyboard click-through, screen-reader behavior, Safari/Firefox, physical devices, and native browser zoom were not rechecked for this CSS-only change.

## About corner-overlap follow-up

- `npm run build && git diff --check`: passed; Astro check reported 0 errors, 0 warnings, and the existing hint for JSON-LD in `src/layouts/BaseLayout.astro:61`.
- Playwright MCP against static preview: `/`, `/en/`, `/id/` at `320`, `390`, `820`, and `1440px` wide, `900px` high, with normal and reduced motion (24 settled About states). For reduced motion the About anchor was aligned to its scroll margin before measuring. White label with `3px` Ink stroke and `paint-order: stroke fill` remained visible across the card's upper-left edge. All checks passed: minimum `20.4px` label-to-title gap, minimum `27.6px` label-to-navbar gap, label stayed within viewport, and document scroll width equaled viewport width. Viewport screenshots at `320px` and `1440px` were inspected.
- Playwright MCP at `320×740`: after scrolling into the intro, the sticker remained hidden during the card entrance, then animated when `.is-about-settled` applied. Of 90 animation frames sampled, 38 had visible opacity; minimum visible left bound `1.41px`, title gap `19.02px`, navbar gap `34.1px`, and no horizontal overflow. At the same size, About CTA received focus and a visible `3px` outline; inner content scrolled `113.5px` to keep the focused CTA visible.
- Full Hero/navbar interaction regression, physical devices, Safari/Firefox, native zoom, and screen-reader behavior were not rechecked for this follow-up. Existing mobile navbar link crowding remains outside this About-only change.

## Desktop width and language-mode refinement (2026-12-11)

- `npm run build && git diff --check` passed: 0 errors, 0 warnings, 1 existing hint at `src/layouts/BaseLayout.astro:61`; build produced `/` and `/en/` only, with no `dist/id/index.html`. `public/sitemap.xml` lists `/` only, and static preview returned 404 for `/id/`.
- Playwright MCP confirmed `/` and `/en/` have English H1, `lang="en"`, `og:locale=en_US`, canonical `/`, `hreflang` only `en` and `x-default`, and no language toggle.
- At `1024`, `1440`, and `1600px` wide on both routes, About, transformation, services, approach, outcome, contact, and footer share aligned `section-shell` bounds: `992`, `1080`, and `1080px`. Hero uses the same shell; navbar retains its independent width. Desktop sticker computed `66.048–88.8px` font and `4.5px` stroke versus the previous `44.032–59.2px` font and `3px` stroke. In normal and reduced motion at those widths, minimum title gap was `9.36px`, navbar gap `12.37px`, and no horizontal overflow. Screenshot of desktop About at `1600px` inspected.
- At `320×740`, `390×900`, and `820×900` on both routes, normal and reduced motion showed the label in viewport and clear of title/navbar; no horizontal overflow. Narrow widths retain `3px` stroke. About CTA focus showed a `3px` outline, and at `320×740` inner card scrolled `96px` to reveal it. Full Hero/navbar interaction regression, screen readers, Safari/Firefox, native zoom, and physical devices were not checked.
- Earlier `/id/` browser results above document historical builds, not currently deployed behavior.

## Desktop grid follow-up (2026-12-11)

- `npm run build && git diff --check` passed: 0 errors, 0 warnings, 1 existing Astro hint at `src/layouts/BaseLayout.astro:61`.
- Playwright MCP checked `/` and `/en/` at `1024`, `1440`, `1600`, `820`, `390`, and `320px` in normal and reduced motion (24 states). Hero, About, transformation, services, approach, outcome, contact, and footer share left and width bounds: `992`, `1140`, `1140`, `788`, `358`, and `288px`. At `1440/1600px`, scrolled navbar remains about `1080px`, `60px` narrower than the new desktop shell. Mobile widths retain their original `16px` side gutters. Document scroll width equaled viewport width in every state.
- About anchor clicked in each state: label stayed inside viewport, with minimum `9.36px` gap to title and `12.37px` to scrolled navbar. A `1440px` reduced-motion About screenshot was inspected. The navbar/Hero collision previously found at `320/390px` remains outside this grid-only change; no full interaction or accessibility audit was repeated.

## About two-column template (2026-12-11)

- `npm run build && git diff --check` passed: 0 errors, 0 warnings, 1 existing Astro hint at `src/layouts/BaseLayout.astro:61`. Build now generates only the Services editorial photo; About contains no photo, caption, logo, or animation.
- Playwright MCP checked `/` and `/en/` at `320×740`, `390×844`, `820×900`, `1024×900`, `1440×900`, and `1600×900` in normal and reduced motion (24 states). About has one column at or below `820px`, two columns above, with both paragraphs and CTA beneath the heading; the empty visual is square, centered for future content, and clipped. Label remained in viewport, clear of heading (minimum gap about `9px`) and navbar (minimum gap about `12px`); no horizontal overflow. Screenshots inspected at `1440px` and `320px` with reduced motion and `320×900` with normal motion.
- At `320×740` with intro motion enabled, Tab reached the CTA and showed a `3px` focus outline; inner About content scrolled `331px` of `352px` available. Manual inner scroll revealed the full visual placeholder at `320×900`. Card still computes Butter `rgb(246, 230, 165)`, 2px Ink border, `28px` radius, and existing offset shadow. Browser console reported zero errors. Actual 3D logo/animation, full keyboard audit, Safari/Firefox, native zoom, screen reader, and physical devices not checked.
- Separate pre-existing mobile navbar/Hero crowding remains outside this About-only change; previous audit at `anti-slop/audit-001-2026-12-11.md` still applies.

## About card height and desktop-first follow-up (2026-12-11)

- `npm run build && git diff --check` passed: 0 errors, 0 warnings, 1 existing Astro hint at `src/layouts/BaseLayout.astro:61`. About content now reserves top space via shared padding; no inner scroll or `max-height` on the intro card.
- Playwright MCP checked `/` and `/en/` at 320×740, 390×900, 820×900, 1024×900, 1440×900, 1600×900 in normal/reduced motion; also desktop at 1024×1100, 1440×1200, 1600×1200, and 1024/1440/1600×650. The card's content had no scrollable height, document had no horizontal overflow, title stayed 70–136px from card top, and sticker had no title/navbar collision. CTA and visual remained inside card. Screenshots of 1440×900 document flow and 1440×1200 settled intro inspected; console showed 0 errors.
- Normal-motion intro activated only when Hero and whole About card fit between top/bottom clearances (1024×1100 and 1440/1600×1200). On shorter or narrower viewports it remained normal page flow; resizing 1440×1200 to 1440×900 disabled intro without making content inert. At 320×740, CTA focus outline measured 3px, and page scroll brought the visual into view. Direct About anchors resolved on both routes.
- Earlier inner-scroll checks above are historical, not current behavior. Desktop view is current development priority; mobile visual polish is postponed. Narrow-width checks cover access and horizontal-overflow safety only, not mobile design approval. Full mobile interaction/keyboard traversal, physical devices, Safari/Firefox, screen readers, and zoom remain unchecked; pre-existing mobile navbar/Hero crowding remains open.

## About blue background fallback (2026-12-11)

- `npm run build && git diff --check` passed: 0 errors, 0 warnings, 1 existing Astro hint at `src/layouts/BaseLayout.astro:61`.
- Playwright MCP checked `/` and `/en/` at 1440×900, 1024×768, 820×900, 821×900, and 1440×1200 with normal and reduced motion (20 states). In normal flow, `.about-field` computed Primary blue `rgb(57, 113, 184)` across viewport width, from after the Canvas-colored Hero through the card and its bottom spacing, including the 820px tablet breakpoint. Hero stage remained Canvas `rgb(251, 252, 238)`. At 1440×1200 with normal motion, intro remained active: field transparent and full-viewport Primary-blue wash settled behind the card.
- On both routes, About anchors opened; in normal flow CTA and visual were reachable through page scroll, `.about-content` had no inner scroll, and page had no horizontal overflow. Resizing active intro from 1440×1200 to 1440×900 restored the fallback blue field. Screenshots inspected at 1440×900 and 820×900; browser console reported no errors.
- Desktop development remains prioritized; mobile visual polish is deferred. Tests cover tablet breakpoint and flow safety, not a full mobile design or device audit. Earlier inner-scroll checks remain historical; physical devices, other browser engines, screen readers, and zoom remain unchecked.

## Hero–About transition restoration (2026-12-11)

- `npm run build && git diff --check` passed: 0 errors, 0 warnings, 1 existing Astro hint at `src/layouts/BaseLayout.astro:61`.
- Playwright MCP checked `/` and `/en/` at 1440×900, 1024×768, 821×900, 820×900, and 1440×1200 in normal/reduced motion (20 states). Normal motion enabled intro at every tested size: the blue wash moved during the 12.5%-viewport phase, settled at the 25% trigger, and About card/CTA/visual stayed inside the expanded sticky stage. At 1440×900 the stage measured 1075px for a 733px card; at 820×900 it measured 1578px for a 1236px card. The scene retained at least 205svh and allowed page scrolling to the lower visual without internal or horizontal scroll. Screenshots inspected at 1440×900 and 820×900; browser console had no errors.
- Clicking `#about` on desktop focused the card; direct `/#about` and `/en/#about` resolved. Scrolling back to top reversed the wash and restored Hero access; resizing 1440×1200 to 1440×900 kept intro active with the taller stage. Reduced motion suppressed the wash and kept full-width About field Primary blue through the 820px tablet breakpoint. At 1440×650 the short-viewport fallback remained normal flow; at 320×740 normal motion still enabled intro and page scroll exposed CTA and visual, but mobile polish was not assessed.
- Earlier checks claiming the full-card-fit gate disabled intro at 1440×900 are historical. Desktop development remains prioritized; mobile visual polish is postponed. Physical devices, Safari/Firefox, screen readers, and zoom remain unchecked.

## Desktop-window and tablet-portrait About follow-up (2026-12-11)

- `npm run build && git diff --check` passed: 0 errors, 0 warnings, 1 existing JSON-LD hint in `src/layouts/BaseLayout.astro:61`. Build emitted `/` and `/en/`.
- Before changes, Playwright MCP reproduced the fixed-height cutoff on both routes: at 1200×700 and 1024×650 `intro-ready=false`, wash absent, no animated forward/reverse; at 1200×760 and 1440×900 it worked. Tablet portrait 768×1024 had a 1158px-tall card (top 174px after settling), and 820×1180 a 1236px-tall card (top 180px); both were horizontally centered but taller than the viewport. Landscape 1180×820 used the two-column desktop card (663px high, top 148px).
- After changes, both routes at 1200×700 and 1024×650 have `intro-ready=true`; scroll past 25% settles the wash/card, scrolling back reverses. The 1024×480 Hero-too-tall case remains normal flow. Portrait 768×1024: card top/bottom approximately 159/866px, leaving approximately 159/158px; 820×1180: 222/959px, leaving 222/221px. Portrait placeholder is square at 220px and centered horizontally. At 768×900 the card stays scrollable by document flow when its top clearance prevents perfect centering. Landscape 1180×820 retains top 148px, 663px card and approximately 423px placeholder. No horizontal overflow in sampled states.
- CTA on both routes kept 3px focus outline; native document `scrollIntoView({block:'center',behavior:'instant'})` exposed it at 1024×650 and 1200×700 without inner card scrolling. Bare programmatic `focus()` did not immediately bring it fully into view at these short heights; avoid interpreting focus alone as scroll-access verification. Reduced motion on both routes at 768×1024 and 1200×700 kept normal-flow blue field and disabled intro. Portrait normal-motion screenshot at 768×1024 was inspected. Physical tablets, other browser engines, native zoom, and screen-reader interaction remain unchecked.

## Tablet-portrait About centering follow-up (2026-12-11)

- `npm run build` passed: 0 errors, 0 warnings, 1 existing Astro JSON-LD hint at `src/layouts/BaseLayout.astro:61`.
- Playwright MCP on `/` and `/en/` with normal motion: at 768×1024, 820×1180, 834×1194, and 1024×1366 the settled About card's horizontal offset was 0px and vertical center offset was 0.23, 0.18, 0.11, and −0.04px respectively; portrait visual width 220px. At 834×840 and 1024×1040 vertical offset stayed within 1px. Landscape 1024×768 retained desktop card top 148px and visual width about 368px.
- Short portrait 768×800, 834×750, and 1024×700 retained minimum top clearance instead of forcing center when the card could not fit with safe spacing. The CTA received focus with a 3px outline and content remained accessible via page scroll; at 1024×700 a single `scrollIntoView` did not bring the CTA fully into viewport until further native scrolling. Forward/reverse worked, no horizontal overflow or browser console errors were observed. Reduced motion at 834×1194 and 1024×1366 disabled intro, kept full-width blue normal flow and left the card interactive. Physical devices, Safari/Firefox, native zoom and screen readers remain unchecked.

## iPad Pro 13 portrait correction (2026-12-11)

- Before correction, Playwright MCP at `1032×1376` measured the About card top `180px`, height `615.24px`, and vertical center offset `−200.38px`: prior portrait breakpoint ended at `1024px`. The pre-fix screenshot showed substantial empty blue space below the card.
- `npm run build` passed (0 errors, 0 warnings, one existing JSON-LD hint at `src/layouts/BaseLayout.astro:61`). On `/` and `/en/`, Playwright MCP at `1032×1376` after correction measured the settled card top/bottom `380.5/995.7px`, vertical center offset `+0.12px`, horizontal offset `0px`, and portrait visual width `220px`. Screenshots of both settled routes were captured and visually inspected: `/tmp/pi-playwright-mcp/mawken-0f598a70f4ad/page-2026-12-11T15-18-14-435Z.png` and `/tmp/pi-playwright-mcp/mawken-0f598a70f4ad/page-2026-12-11T15-18-16-300Z.png`.
- Both routes at `768×1024`, `834×1194`, and `1024×1366` stayed within `0.23px` of viewport center; landscape `1376×1032` kept full-size visual (`~420px`) and desktop card top (`175.4px`), while `1440×900` remained desktop. Scroll forward/reverse passed; at short `1032×700`, top clearance kept card below navbar and normal page scroll to y=900 exposed CTA at y=501–555 without inner scrolling. CTA focus outline was `3px`; reduced motion kept normal-flow blue About field and card interactive. No horizontal overflow or console errors observed. Physical iPad, Safari/Firefox, screen-reader use and zoom were not checked.

## Wide-desktop About proportions (2026-12-12)

- `npm run build && git diff --check` passed: 0 errors, 0 warnings, 1 existing Astro JSON-LD hint at `src/layouts/BaseLayout.astro:61`.
- Playwright MCP checked settled About on `/` and `/en/` at 1024×768, 1440×900, 1600×900, 768×1024, 1032×1376, and 390×844, with normal and reduced motion (24 route/viewport/motion states). At 1440×900 the card became 992×696px (was 1140×733px); at 1600×900 it became 992×705px (was 1140×754px). The empty visual measured 294×294px on both wide desktops; 1024px desktop, tablet portrait, and mobile retained their prior card and visual dimensions. Sticker-to-heading bounding gap remained at least 7px on wide desktop and 19px on smaller widths. No internal or horizontal overflow; CTA remained within the card.
- Normal-motion deep links settled the overlay; reduced motion kept normal-flow Primary-blue About background. CTA focus showed a 3px outline and remained onscreen at 390×844, 1024×768, and 1440×900. On both routes, scrolling back to top reversed the overlay and restored Hero access. A settled 1440×900 screenshot was inspected. No change to Hero–About JavaScript or About copy; no new pixel-based CSS values added.
- Browser measurements are in CSS pixels, not CSS authoring units. Physical devices, Safari/Firefox, screen readers, and native browser zoom were not checked; mobile visual polish remains deferred.

## Wide-desktop About height follow-up (2026-12-12)

- `npm run build && git diff --check` passed: 0 errors, 0 warnings, 1 existing Astro JSON-LD hint in `src/layouts/BaseLayout.astro:61`. Only wide-desktop CSS changes: relative-unit top/bottom padding, heading, and sticker size; content, width cap, and JavaScript unchanged.
- Playwright MCP on `/` and `/en/` at 1440×900 and 1600×900 measured About card heights 641.7 and 647.7 CSS px, previously 695.9 and 705.3; width stayed 992 CSS px. Sticker-to-heading gap was at least 8.8 CSS px and sticker-to-scrolled-navbar gap at least 20.2 CSS px. CTA and square placeholder remained inside card. Settled 1600×900 screenshot inspected.
- Both routes at 1440×900, 1600×900, 1024×768, 1032×1376, and 390×844 under normal/reduced motion (20 states): no internal or horizontal scroll, smaller-width card dimensions unchanged, reduced motion disabled intro and retained blue normal-flow field. Navbar About click focused card and opened overlay; scrolling to top reversed it and restored Hero. Tab from direct `#about` focused CTA with visible 3px outline within viewport on both routes.
- CSS authoring uses relative units for the new wide-desktop sizing; browser geometry above is reported in CSS pixels. No physical devices, Safari/Firefox, screen readers, or native browser zoom checked. Mobile visual polish remains deferred.

## About card viewport anchor and rendered section order (2026-12-12)

- `npm run build && git diff --check` passed: 0 errors, 0 warnings, one existing JSON-LD hint at `src/layouts/BaseLayout.astro:61`. `src/scripts/home.js` now uses the greater of viewport-center top and safe top clearance for the card; no About content markup, alignment, or CSS changed in this step.
- Playwright MCP checked settled `/#about` and `/en/#about` with normal motion: at 1032×1376 card center offset +0.1 CSS px; 768×1024 +0.2 CSS px. At 1440×900 offset +23.8 CSS px (top 153px) and at 1200×760 +61.8 CSS px (top 148px): centering would bring the corner sticker too close to the fixed navbar, so safe clearance takes precedence. At 1024×768, top stays 148px. On both routes the grid stayed two columns above 820px (`546px / 294px` at 1440×900) and stacked at narrower widths; text and CTA remained left-aligned.
- At 390×844, card height 902.6 CSS px exceeds viewport height; card top stays 148px and native page scroll fully exposes the visual at scroll position 1130, with no internal or horizontal scroll. 320×740 also kept top 148px and no horizontal overflow. Navbar About click opened/settled the overlay and focused the card; Tab focused CTA with visible 3px outline; scrolling back to top restored Hero and inert states on both routes. Direct `#about` opened the overlay. `#services` follows About directly; `#transformation` is absent. Reduced motion on both routes at 1440×900, 768×1024, and 390×844 disabled intro, retained normal-flow blue About field and interactive card, and showed no horizontal overflow.
- Browser check limitation: one `/en/#services` reduced-motion direct load still had Services 750 CSS px above viewport after 1.6s; other `#services` samples settled at the target. This anchor behavior is not changed by the card-position adjustment and needs separate investigation. Physical devices, Safari/Firefox, screen readers, and native zoom were not checked.

## About clay logo Three.js (2026-12-12)

- `npm ls three`: `three@0.187.0`. `npm run build && git diff --check` passed: 0 Astro errors, 0 warnings, 1 existing JSON-LD hint at `src/layouts/BaseLayout.astro:61`. Vite warns about a minified chunk over 500 kB: lazy `about-logo.p5LtpYkb.js` is 569,307 bytes (556 KiB), while the initial HomePage script is 29.2 KiB. No Three.js in the initial bundle; it imports when About approaches the viewport. `npm install` reported 12 audit advisories (6 moderate, 6 high); no automatic dependency upgrades attempted.
- Playwright MCP on `/` and `/en/` at 1440×900, 1032×1376, 768×1024, and 390×844 under normal and reduced motion: WebGL canvas filled the existing square visual, card dimensions respectively 992×642, 1000×615, 736×707, and 358×903 CSS px on both routes, grid stayed two columns above 820px and one below, document overflow 0. Normal-motion screenshots changed between frames in all 8 states. Reduced-motion screenshot samples stayed identical in 6/8 initial captures; two changed while the page settled after navigation, and a follow-up at `/en/` 1440×900 after settling stayed identical across 700ms. No source image or canvas affects card dimensions. A WebGL-disabled test on both routes confirmed completed fallback image visible and canvas opacity 0. Hero–About forward/reverse and inert states passed on both routes; CTA focused with visible 3px outline. Screenshots of the 3D scene and settled About card inspected; Playwright console reported 0 errors.
- Limits: screenshot differences can include page positioning; no GPU profiling, physical device, Safari/Firefox, 200% zoom, or screen-reader check. Model contour is sampled from raster PNG, not a vector master; front lettering uses a shallow texture plane rather than true individually extruded letters. The ornamental cursor is not an interactive cursor. Separate narrative 3D/story greybox remains unbuilt.

## About vinyl redesign and 3D MawKen logo (2026-12-12)

- `node src/scripts/logo-contours.check.mjs` printed `logo-contours ok` (ring mask: 1 outer +49, 1 hole -9; diagonal saddle stays 2 loops). `npm run build && git diff --check` passed: 0 errors, 0 warnings, existing BaseLayout hint; Vite still warns over 500 kB for lazy `about-logo.BaeP17cw.js` at 567,415 bytes. `grep -rl WebGLRenderer dist/_astro` matched only that chunk. About copy has no em dash. WCAG contrast: white on Primary 4.97:1, Ink on Butter 9.39:1.
- Playwright MCP on `/` and `/en/` at 1440×900, 1032×1376, 768×1024, 390×844, normal and reduced motion: grid columns unchanged (`546px 294px`, `501.5px 370.68px`, one column at 768/390); visual border 0, radius 0, no background; internal scroll 0; overflow 0. Card height follows the shorter copy (992×559 at 1440). Normal-motion frames changed in all 8 states; reduced-motion frames stayed identical in all 8. Screenshots at 1440: flat logo on label, popped out at 3/4 with visible side thickness and readable MawKen on hover, flat again after pointer leave; reduced motion still frame with logo out; touch context (`hover: none`) popped out. WebGL-disabled page kept fallback visible without `has-webgl`. Forward/reverse with inert states and CTA focus (3px outline) passed on both routes; 0 console errors.
- Limits: raster-traced contours are approximate; no physical devices, Safari/Firefox, GPU profiling, 200% zoom, or screen reader. `Pixe Space` has no local `@font-face`; browsers currently render the `Pixelify Sans` fallback.

## About sticker, font, vinyl ratio, pointer follow, and ornaments (2026-12-12)

- `npm run build && git diff --check` passed after each step: 0 errors, 0 warnings, and the existing BaseLayout hint. Playwright `getComputedStyle`: sticker stroke `rgb(0, 0, 0)` at 7.6px when 1440 wide (previously 4.5px) and 3.52px at 390 (previously 3px), `textShadow: none`. `.about-cta` and Hero CTA share font family and weight 800. `#about` `backgroundImage: none`.
- Vinyl diameter, measured as the widest dark span in element screenshots: 282/294 (96%) at 1440×900, 210/221 (95%) at 1032×1376, 293/306 (96%) at 390×844. No popped-logo blue reaches the slot edge in any of the three. Hovering top-left vs bottom-right turned the logo in opposite directions. Notes stayed inside the slot across three sampled frames; sparkles were hidden while the logo was flat.
- Regression on `/` and `/en/` at 1440×900, 1032×1376, 768×1024, and 390×844, in normal and reduced motion: grid columns unchanged (`546px 294px`, `501.5px 370.68px`, `670.562px`, `306px`), internal scroll 0, overflow 0. Frames changed in 8/8 normal-motion states and stayed identical in 8/8 reduced-motion states. A touch context showed the logo popped without hover. With WebGL disabled, the fallback image was visible on both routes. Forward and reverse transitions, inert states, and the 3px CTA focus outline passed on both routes. 0 console or page errors.
- Not checked: physical devices, Safari/Firefox, GPU profiling, screen reader, 200% zoom. The 390 element screenshot includes overlapping fixed mobile UI, which is unrelated to this change.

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
- Narrative greybox, normalized scene progress, and separate transformation-story Three.js runtime/final 3D asset remain unbuilt. The isolated About logo runtime and its WebGL fallback were checked above. Initial English narrative copy and Approach structure still need content and browser review.
- Production contact channel, photography approval/credits, and font licensing remain open in `_note/PROJECT_MEMORY.md`. The local Seventies font file is present and wired, but license confirmation remains outstanding.
