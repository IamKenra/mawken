# Development verification

## Approach poster handoff and frameless visual (2026-12-17)

- Playwright Chromium on the dev server: delayed WebM for 950ms, then traversed four stages both ways and jumped rapidly between times. Of 155 visibility samples (57 during seeks), none showed both layers or neither layer; the poster never returned after readiness until forced media failure. At 2.501s on both passes, sampled video alpha was zero while the poster stayed hidden. Rapid jumps settled at 4.402s for a 4.4s target. The blank transition belongs to the source.
- Decoded all 480 frames via libvpx-vp9, inspecting the alpha plane of yuva420p. Nonzero alpha bounds: x [28,931), y [148,811) of 960×960. The widest extent comes from the thin moving wipe. Source WebM SHA-256 matches the integration record. The browser's seek resolution can land on a neighboring frame.
- Compared screenshots and geometry on both routes at 1440×900, 1024×768, 834×1112 and 390×844. Used fresh Vite preview on 4790 for the rebuilt dist because the earlier preview page retained old CSS. Widths of scaled media before/after: 622.4/723.5, 548.2/637.8, 442.2/515.3 and 354/483.3 CSS px (last pair static poster). In screenshots, plain bottle heights were 471/416/336px, phone poster bottle 315px. The nearest visible wipe edge retained at least 3px. The sticky top remained 136px. Across 13 sampled video times per desktop/tablet case, no yellow backing, border, radius, shadow, overlap with the right column or horizontal page overflow.
- Both routes with blocked WebM, JS disabled, reduced motion, short 1440×650, narrow 390×844 and 320×740: 12/12 displayed the decoded poster alone with four readable steps and no horizontal overflow. Intro text reached full opacity after entrance. Shift+Tab/Tab returned visible 3px focus to the Approach navbar link. Computed contrast: Ink/Canvas 11.34:1, Ink/Paper 10.95:1. See `anti-slop/audit-005-2026-12-17.md` for limits.
- `node src/scripts/approach-video.check.mjs && node src/scripts/approach-progress.check.mjs` and `npm run build && git diff --check` passed. Existing Astro JSON-LD hint and Vite chunk advisory remain. Safari/Firefox, physical devices, native zoom and screen readers not tested. Prior yellow-frame entries below are historical.

## About GLB contour refinement (2026-12-17)

- Rebuilt only `Body` and `Lettering` from the alpha contours of `src/assets/logo_blue.png` (1537×1023). Smoothed the traced outlines with closed Catmull–Rom curves, reducing smoothing near corners. Rounded bevels narrow in tight bends. The lettering sits slightly inside the solid blue face at its base; both counters remain open. The original script joins within each line remain intact.
- GLB: 4,169,248 to 1,963,856 bytes (52.9% smaller). Node transforms, mesh bindings and material definitions matched. The other 72 buffer views, including images and non-logo geometry, were byte-identical. One-off geometry checks found no open edges after matching coincident vertices, flipped or degenerate triangles, or crossing outer bevel contours. Body: 6,398 vertices, 11,168 triangles. Lettering: 29,200 vertices, 48,600 triangles. Fewer duplicate vertices saved space despite a combined increase from 55,116 to 59,768 triangles.
- Matched isolated WebGL renders at 1176×1176 (4× the 294px desktop slot), same 30° camera, lights and 4096px shadow map for both versions. Front and three-quarter views (yaw −0.68 rad) showed smooth edges instead of the old stair steps. No visible gaps. Repeated renders at 17 angles matched within each pair; WebGL error 0. The site retains its original 1024px shadow map.
- `node src/scripts/about-logo.check.mjs && npm run build && git diff --check` passed. Existing JSON-LD hint and Vite chunk advisory remain. Preview served the same GLB bytes as the source file.
- Playwright MCP Chromium, `/` and `/en/` at 1440×900, 1032×1376 and 390×844: the new mesh counts loaded, with 294/220/306px slots and no horizontal overflow. Verified flat spin, lift, opposite pointer movement and return. Early automated pointer samples on `/en/` were inconsistent, including a timeout and slot movement during input. Rechecked in the foreground at all three widths with visible slots and screenshots: x moved from approximately −0.096 to +0.096, z returned to −0.468. At 390px scroll the slot clear of the fixed navbar. All six touch emulations auto-lifted, six reduced-motion screenshot pairs matched, and all six blocked GLB requests left the decoded fallback visible. Under reduced motion Tab reached the CTA with a 3px outline across the matrix. The existing Three.js PCFSoftShadowMap fallback warning remains.
- Visual audit: `anti-slop/audit-004-2026-12-17.md`. No physical hardware, Safari/Firefox, Blender round-trip, screen reader or GPU timing checks. Conversion results below refer to the earlier model.

## About GLB conversion (2026-12-17)

- Three.js r187 GLTFExporter exported the original lifted pose (pop 1 at 2 seconds). GLTFLoader reopened the saved file with matching world transforms and triangle counts. Comparing 360×360 WebGL frames under the same camera and lights: zero alpha changes, mean absolute RGBA channel difference 0.129/255. Clay noise is now a baked normal map rather than new random bump detail per load.
- `node src/scripts/about-logo.check.mjs && node src/scripts/approach-progress.check.mjs && npm run build && git diff --check` passed. GLB: 30 nodes, seven materials, two embedded PNGs, no external resources. Astro: 0 errors, 0 warnings, existing JSON-LD hint. Vite's >500 kB advisory remains (lazy JS 618,881 bytes). Astro preview returned HTTP 200 and byte-identical `model/gltf-binary` (4,169,248 bytes).
- Playwright MCP Chromium, both `/` and `/en/`, 1440×900, 1032×1376 and 390×844: one GLB request per page; slots 294/220/306 CSS px; reduced-motion center scanline spans 95.9/95.9/96.1%. Checked raised lettering, groove texture, shadows, spin, arm drop, moving notes, sparkle visibility and scale, post-load pointer entry, opposite pointer positions and return. Inspected desktop flat/lifted and phone still screenshots. At 390px the lower record starts below the fold; scroll past the sticky hold for full view. Emulated touch auto-lifted in all six cases. Six reduced-motion screenshot pairs matched with no intervening renders. Tab reached the 54px CTA with 3px outline; no default-size horizontal overflow. Three.js warns that PCFSoftShadowMap falls back to PCFShadowMap.
- Blocking GLB and denying WebGL separately kept the decoded 600px fallback visible and canvas transparent in all 12 cases. Forced context loss also restored it on `/en/` at 390px. For delayed hover, CTA navigation, contrast and text enlargement results see `anti-slop/audit-003-2026-12-17.md`.
- Not checked: Blender re-export, Safari/Firefox, physical devices, screen readers, native zoom or production transfer time. Earlier contour-tracer checks below are historical.

## Approach video integration — step 1 (latest file)

- `shasum -a 256 src/assets/supalove_product_story.webm`: `6f5f908fe3c00a2f271715147259a64724c379aff1d92e9be37d8b15219cd5a1`; 1,060,666 bytes. Latest file differs from older sample described below. Bundled compositor `ffprobe` with `DYLD_LIBRARY_PATH` reports VP9 960×960, 30 fps, 480 frames, duration 16.000 s, one video stream, no audio, `alpha_mode=1`. `ffprobe` pix_fmt `yuv420p` alone does not describe the auxiliary alpha plane.
- Bundled `ffmpeg -c:v libvpx-vp9 -pix_fmt rgba` decoded samples at 0.5 s intervals and around 2.4/2.6, 7.2/7.4/7.6, 10.3/10.7, 13.6/13.9/14.2/14.4/15.966 s. Corners are `(0,0,0,0)`, and representative object alpha spans 0–255. Contact sheets and light/dark composites inspected. Observed chapter cuts/overlaps: plain bottle until ~2.5, graphic process ~2.6–7.6 (finished bottle appears ~7), website screens ~7.6–13.9 (second layout ~10.5), bottle return ~13.9–16 (stable ~14.2). These are measured visuals, not storyboard draft boundaries; frame-level edge audit of all 480 frames not done.
- `src/assets/supalove-product-story-poster.png` decoded at 15.966 s: 960×960 RGBA, transparent corners, alpha bbox `(312,168,648,792)`, range 0–255. Viewed over `#fbfcee` and `#242424`; product and label stay visible. Source video unchanged. Browser seek, alpha compositor support and fallback remain unverified until runtime steps.

## Approach video integration — runtime verification (2026-12-14)

- `node src/scripts/approach-progress.check.mjs && npm run build && git diff --check`: pass. Astro 0 errors, 0 warnings, 1 existing inline-JSON-LD hint at `BaseLayout.astro:61`; existing Vite >500 kB chunk warning remains in build containing About's Three.js. No Approach renderer reference remains; source WebM SHA-256 unchanged from step 1. Testing served `dist/` through Vite preview on localhost because a pre-existing Astro preview occupied port 4321 and Python `http.server` ignores byte Range requests, which stalls video seek.
- Playwright MCP Chromium against static production build on `/` and `/en/` at `1440×900`, `1024×768`, `834×1112`, `390×844`, and `1440×650`: yellow frame/video content box widths 626/622, 552/548, 446/442, 358/354, 490/486 px respectively (2 px border each side), both centered and square, `object-fit: contain`, with video paused, no autoplay/loop, no document horizontal overflow. Desktop tall viewports enhance; mobile and short viewports show transparent final-frame poster and four visible stages without sticky clipping. Screenshot at 1440×900/Launch confirmed the video screen alpha composites with Butter frame and Canvas outside; outer transparent margin belongs to the 960×960 source itself. Video element was not enlarged beyond frame, so source would not be cropped.
- On `/` and `/en/`, scroll samples in both directions reached Clarify/Build/Launch/Evolve with matching headings, disclosure visible only for Launch, and settled video times about 0.30/3.20/9.10/14.48 s; reverse returned ~9.13/3.21/0.33 s. Rapid jump ~0.97→0.02 settled ~15.74→0.22 s with no active seek. Browser deep link `#approach`, resize, pageshow and dynamic reduced-motion toggles checked. Delayed media request retained poster until metadata/frame ready, then displayed target ~10.11 s. Invalid WebM/unsupported codec simulation and source error after successful playback returned poster and all four visible stages. JS-disabled context retained poster and stages on both routes. `video.currentTime` may be rounded by decoding and `scrollTo` geometry, not necessarily exact target fractional frame.
- Keyboard Focus/Enter on Approach nav at 390px: 3 px outline, hash `#approach`, settled section top ~0; About canvas, 6 Services cards and Contact mailto remain in DOM; full interaction regression beyond these points not repeated. Contrast script: Ink on Canvas 11.34:1, Ink on Paper 10.95:1. Simulated 200% root font at 1440×900 and 390×844 kept Approach frame and sticker in viewport, no document overflow; native browser zoom and whole-page accessibility audit not run. Chromium emitted zero JS errors and one existing About Three.js warning in the sampled sessions.
- **Not verified:** actual Firefox and WebKit/Safari engines, physical iOS/Android, screen readers, full 480-frame alpha edge audit, and real bandwidth/power behavior. MCP provided only Chromium: creating a context with a `browserName` property still returned Chrome UA, so that attempt is not cross-browser evidence. Browser `canPlayType` alone cannot certify VP9 alpha; unsupported/failed media falls back, but a browser that decodes VP9 while dropping alpha without reporting an error may still show an opaque matte. Do not claim alpha/seek support for untested engines. The previous storyboard-gate text below predates the supplied/integrated file and is historical only.

## Approach video storyboard gate (not produced)

- `_note/APPROACH_VIDEO.md` records approved-plan storyboard as a **proposal**, not an approved visual or rendered output: plain almond-milk bottle and `?`; SUPALOVE branding/packaging; brand/sales website concepts; return to product and cooperation CTA kept in HTML. Proposed 960×960, 30 fps, 480 frames, holds and VP9 alpha require prototype/review before finalizing. Existing website source/runtime unchanged in this step.
- Inspected `src/assets/supalove.png`: 736×1317 RGBA front photo of labeled **Chocolate** Almond Milk, SHA-256 `4228fca4ccffac0ba6bfa7f5d3341e5cac39d5d8bc22771eef1b36626bdfeec1`. Initial inspection found no separate plain-bottle, official logo/flat label, companion packaging, or brand/sales website assets. User subsequently supplied `plain bottle.png` and `sticker bottle.jpeg`; the latter is a 1248×832 JPEG, SHA-256 `05c7b1ba45c1cd3d85fb2f6c924e652a77b225cd12a9f8930512aed1da39621e`, showing SUPA/LOVE lettering and Chocolate Almond Milk label colors, with left/right edges cropped. It is a visual reference, not an isolated transparent logo or complete print-ready label. User approved isolating the visible logo portion for concept animation; no extraction/render performed yet. Cropped edges must not be invented. `_note/3d/supalove-label.png` is a crop from the source photo, not approved logo artwork; Blender model previously rejected. Source photo not modified, copied, or uploaded in this step. User later confirmed SUPALOVE is their product and approved its photo for this video; do not request proof of product ownership again. Origin/permissions for separate plain-bottle image and any requested public credit are not specified. Remotion production licensing still separate. After inspection, user supplied `src/assets/plain bottle.png` (1024×1024 RGBA, SHA-256 `b8bf379f9afc99aa1a7d53e1ea8d50b417012f5b6e704848b17809e6b07abc17`) and approved it as an illustrative opening bottle; user approved opening visual; origin/rights for this separate image and public credit not specified. Its silhouette and checked cap differ from labeled SUPALOVE. User clarified these are intentionally two different bottles: narrative illustrates a general process from unbranded product to market-ready brand with branding and digital marketing, not one object's physical transformation or SUPALOVE project history. User agreement to this bottle does not establish approval of remaining logo/label, packaging, website reconstructions or complete storyboard: **stop at gate 1** until the remaining inputs are approved.
- User selected `src/assets/supalove.png` for finished product and requested an internet search for a plain bottle. Inspected Wikimedia Commons candidates [004-almondmilk.jpg](https://commons.wikimedia.org/wiki/File:004-almondmilk.jpg) (Kjokkenutstyr, CC BY-SA 4.0, white almond milk in open bottle) and [Milk bottle and two doughnuts.jpg](https://commons.wikimedia.org/wiki/File:Milk_bottle_and_two_doughnuts.jpg) (www.Pixel.la Free Stock Photos, CC0, milk type unverified). Neither matches SUPALOVE's silhouette, white cap and chocolate contents or offers a transparent isolated product. Preview files only in `/tmp`; nothing added to project assets. Attribution and ShareAlike obligations for candidate adaptations remain to be reviewed. No stock photo approved for production; gate 1 remains open.
- Revised single-video prompt after user feedback: bottle and website mockup centered within 960×960 frame; alpha outside subject requested (not opaque cream); visible SUPA/LOVE/ribbon/Chocolate Almond Milk graphic assembly specified; product required inside both conceptual website layouts. Prompt itself cannot prove model supports three references, 16 seconds, faithful lettering, or alpha. No generated video inspected; website CSS centering, alpha export/seek, browser compatibility, poster/reduced-motion states, Remotion Studio and website integration not tested. No new build/browser test claimed for Markdown-only planning; `git diff --check` is the applicable verification.

## SUPALOVE image-to-GLB candidate (2026-12-13; rejected, not integrated)

- User authorized uploading `src/assets/supalove.png` to a hosted image-to-3D service. Official TripoSR Space `https://huggingface.co/spaces/stabilityai/TripoSR` reported `RUNTIME_ERROR`; its official Stable Fast 3D alternative `https://stabilityai-stable-fast-3d.hf.space/` was running without login or payment. Uploaded the original 736×1317 PNG there. The demo produced a background-removed preview showing the bottle and most front lettering, then successfully generated a GLB with default foreground ratio `0.85`, remeshing `None`, target vertex count `-1`, and texture size `1024`. Generation ran on the hosted Space, not the local Mac. No model file was saved in the repo because the visual gate failed.
- Inspected the generated file via the demo's download URL before integration: HTTP 200, 891,544 bytes, binary `glTF` magic, version 2, matching declared length and glTF asset version `2.0`; one mesh with one primitive (positions, normals, UVs, indices), one PBR material, two embedded JPEG images and two texture records. No separate bottle/cap/label meshes were present. Generator metadata: `https://github.com/mikedh/trimesh` (exporter, not the AI model).
- Compared the demo viewer's front and small-angle renders against the original photo. The generated bottle has a markedly narrower/longer body and a tiny gray cap rather than the source's broad, rounded shoulder and prominent white cap; label and lettering are blurred, compressed, and not suitable as faithful SUPALOVE artwork. Small-angle inspection does not establish fidelity of the unseen back. The result fails the approved shape/label gate and cannot support a clean unlabeled-to-branded reveal from separate parts. No GLB was downloaded to `public/models/`, and the existing Approach scene was not replaced.
- Model/output rights: the [Stable Fast 3D model card](https://huggingface.co/stabilityai/stable-fast-3d) links to [Stability AI Community License](https://stability.ai/license) and says free research/non-commercial and commercial use for organizations/individuals with annual revenue up to US$1M; at US$1M or more, commercial use of SF3D **or its outputs** requires an enterprise license. Do not assume the user's revenue or clearance for public commercial deployment. One front photo cannot establish back geometry or full wraparound label art, regardless of GLB validity.
- Stopped at the step-1 visual gate as approved; steps 2–3 were not executed. No build/browser integration verification claimed for this candidate.

## Approach-only product story (2026-12-13)

- `node src/scripts/approach-progress.check.mjs && node src/scripts/logo-contours.check.mjs && npm run build && git diff --check`: passed. Astro: 0 errors, 0 warnings; existing JSON-LD script hint at `src/layouts/BaseLayout.astro:61`. Vite still warns about the existing Three.js chunk >500 kB.
- Playwright MCP, static preview: `/` and `/en/` at 1440×900, 1032×1376, 768×1024, 390×844, 320×740 and 1440×650, normal and reduced motion. Both routes kept `Our Approach`, 4 semantic stages, 6 Services cards, Contact, original 1.2fr / 0.8fr desktop grid, and no horizontal overflow in all 24 combinations. At 1440×900 and 1032×1376 normal-motion viewports the scene enhanced; short/narrow/reduced viewports showed 4 visible fallback stages with CSS bottle and hidden canvas. On initial deep-link samples immediately after navigation, the scene was still loading, so canvas was hidden as intended; later settled desktop samples had `is-ready` canvas with no console errors.
- On each route at 1440×900, direct `#approach` and normalized scroll positions showed stages 0→1→2→3→2→1→0 with matching title and paragraph. Both sticky columns stayed at y=136px. Screenshot of Launch checked: stylized branded bottle, marketing concept card and website concept card in left slot; heading and paragraph on right. Stage markup retains Clarify/Build/Launch/Evolve names for fallback. SUPALOVE is explicitly labeled illustrative, not Mawken client work. Photos `src/assets/supalove.png` and `.jpeg` not edited or used as precise label art.
- Runtime toggling reduced motion reset title to Clarify, hid canvas, and exposed 4 stage descriptions; toggling back restored scroll-derived stage and canvas. Resizing desktop→390px→desktop likewise switched fallback/enhancement. In an actual JS-disabled browser context, 4 stage headings, CSS bottle, and zero horizontal overflow remained. Simulated 200% root text at 1440px and 390px gave document overflow 0 only because the body clips horizontal overflow: intro content itself overflowed (`scrollWidth` 568px vs 418px at desktop, 379px vs 358px mobile); sticker right edge exceeded viewport at 390px. This fails Approach zoom safety; native browser zoom was not tested. See AFTER audit finding 4.
- Navbar `#about`, `#services`, `#approach`, `#contact` links were checked in reduced and normal motion on both routes: hashes resolved; after 1.3s normal-motion settling, Approach top=0px and Contact top≈3px. Browser back from Contact to Approach restored `#approach` and Clarify, though section top was -152 to -181px in two normal-motion samples (scroll restoration differs from first navigation). Keyboard Enter on Approach link resolved hash at 390px; existing link focus CSS computes a 3px outline, but focus moved to body following navigation. Hero–About–Services animations were not exhaustively replayed; DOM/service count, anchors, and no errors checked. Footer layout not separately screenshot-audited.
- Contrast checker: Ink on Butter 9.39:1; Ink on Paper 10.95:1; Ink on peach concept card 6.43:1; deep blue label on peach 6.16:1; these normal text pairings pass WCAG AA. Existing retro outlined sticker and all site pairings not re-audited. Playwright console: 0 errors, 1 existing Three.js `PCFSoftShadowMap` warning from About visual. WebGL failure/context loss was not force-injected; HTML bottle remains in DOM and canvas visibility is removed on `webglcontextlost`. Screen reader, Safari, Firefox, real touch devices, GPU memory and native zoom not checked. Anti Slop AFTER audit follows separately; issues are not silently fixed.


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

## About liquid edge and mirrored Services/Approach (2026-12-12)

- `npm run build && git diff --check` passed after each step: 0 errors and 0 warnings.
- Drip: the path bbox height measured 29, 64, and 98 when the edge was at 90%, 60%, and 30% of the viewport, and returned to 29 on reverse scroll. This held at 1440×900 (intro), 1032×1376 (intro), and 1440×600 (no intro). Under reduced motion it stayed at a static 66. The drip bottom stays above the Services eyebrow and title (922 < 943, 1321 < 1342, 652 < 673). Screenshots show a wavy edge with no straight line.
- Layout: at 1440×900, the Services intro sits at x=150 and the Approach intro at x=872; both hold `top: 120` while cards scroll. Card columns are 626/626 at 1440 and 557/557 at 1032. At 1366×768 both intros stay sticky and fully visible (bottoms 396 and 489). At 768×1024 and 390×844 they are static and stacked. Approach DOM still starts with the intro. Inner scroll 0, overflow 0.
- Regression on `/` and `/en/` at 1440×900, 1366×768, 1032×1376, and 768×1024, in normal and reduced motion: Hero–About forward and reverse plus inert states, the 3px About CTA focus outline, and unchanged About card and grid all passed. Fresh deep links to `#services` and `#approach` (loaded from `about:blank`) land with the title at 173/161/118 on both routes; before the corrected jump they drifted to 252–518. Same-document hash changes and nav clicks also land with the title visible. 0 console errors.
- Not checked: physical devices, Safari/Firefox, screen reader, 200% zoom, mobile visual design (postponed).

## About sticker, font, vinyl ratio, pointer follow, and ornaments (2026-12-12)

- `npm run build && git diff --check` passed after each step: 0 errors, 0 warnings, and the existing BaseLayout hint. Playwright `getComputedStyle`: sticker stroke `rgb(0, 0, 0)` at 7.6px when 1440 wide (previously 4.5px) and 3.52px at 390 (previously 3px), `textShadow: none`. `.about-cta` and Hero CTA share font family and weight 800. `#about` `backgroundImage: none`.
- Vinyl diameter, measured as the widest dark span in element screenshots: 282/294 (96%) at 1440×900, 210/221 (95%) at 1032×1376, 293/306 (96%) at 390×844. No popped-logo blue reaches the slot edge in any of the three. Hovering top-left vs bottom-right turned the logo in opposite directions. Notes stayed inside the slot across three sampled frames; sparkles were hidden while the logo was flat.
- Regression on `/` and `/en/` at 1440×900, 1032×1376, 768×1024, and 390×844, in normal and reduced motion: grid columns unchanged (`546px 294px`, `501.5px 370.68px`, `670.562px`, `306px`), internal scroll 0, overflow 0. Frames changed in 8/8 normal-motion states and stayed identical in 8/8 reduced-motion states. A touch context showed the logo popped without hover. With WebGL disabled, the fallback image was visible on both routes. Forward and reverse transitions, inert states, and the 3px CTA focus outline passed on both routes. 0 console or page errors.
- Not checked: physical devices, Safari/Firefox, GPU profiling, screen reader, 200% zoom. The 390 element screenshot includes overlapping fixed mobile UI, which is unrelated to this change.

## About–Services liquid flood and section stickers (2026-12-12)

- `npm run build && git diff --check` passed after each step: 0 errors, 0 warnings.
- Flood top / About card top while scrolling: 1440×900 1044→905→730→0 with the card fixed at 171; 1366×768 912→790→638→0 with the card fixed at 148; 1032×1376 1520→1318→1064→0 with the card fixed at 408. Reverse scroll reopened About and then Hero. Ten wheel frames per viewport showed no seam rows; a half-pixel blue line under the stage was fixed by rounding the stage height up. Under reduced motion, without intro (1440×600), and at 390×844 (card taller than the screen), the flood stayed `display: none` and the static drip measured 66 high.
- Stickers: Seventies, `rgb(0, 0, 0)` stroke, and stroke/font size equal to `.about-sticker` (7.6px/76px at 1440, 6.6564px/66.564px at 1032); transform is rotate -9deg. h2 shadow is Sage and font size equals the About h2 (48.96px at 1440, 51.6px at 1032, 46.444px at 1366). With sticky `top: 8.5rem` the sticker clears the navbar and is not clipped (left 11 at 1032, previously -6). At 1366×768 intro bottoms are 344 and 437.
- Regression on `/` and `/en/` at 1440×900, 1366×768, 1032×1376, and 768×1024, normal and reduced motion: Hero and About inert states correct forward and back (Hero and About both inert while flooded); About card and grid unchanged; CTA focus `solid 3px`; deep links and nav clicks to `#about`/`#services`/`#approach` left every h2 below the navbar, inside the viewport, and hit-testable (not covered by the flood); overflow 0; 0 console errors.
- Not checked: Safari/Firefox, physical devices, perceived pacing of the second pinned hold.

## About–Services anchor, Outcome removal, Contact and footer block (2026-12-12)

- `npm run build && git diff --check` passed after each step: 0 errors, 0 warnings. `grep -rn -i outcome src` returns nothing; `#approach` is followed by `#contact`.
- Anchor, mouse wheel: triggered at y 600/541/901 and landed with the Services h2 at 227/226/216 (1440×900, 1366×768, 1032×1376). Eight frames sampled during each anchor all held non-canvas pixels. A first run showed one entirely canvas frame because Services revealed late; the forward anchor now starts the Services reveal itself. A 10-step upward burst of 120px each from Services landed on About (y 405/346/619) with About visible and Hero inert; a second scroll up reached Hero. A programmatic scroll to the page bottom was first redirected to Services; anchors now react only to wheel, touch, and scroll keys.
- Contact and footer at 1440×900 and 1032×1376: Contact `rgb(246, 230, 165)`, footer `rgb(57, 113, 184)`, footer columns share one top (239 and 819), wordmark Seventies with stroke 0px, glyph width 86% of the footer, wrapper bottom equals footer bottom and starts below the meta line (605 > 577; 1165 > 1144). Token contrast: ink on Butter about 9.4:1, white on primary about 4.97:1. Footer link focus is `solid 3px rgb(255, 255, 255)`. At 768×1024 the columns stack without overlap. Liquid edges animate in normal motion and are static under reduced motion.
- Regression on `/` and `/en/` at 1440×900, 1366×768, 1032×1376, and 768×1024, normal and reduced motion (16 runs): Hero to About to Services and back with correct inert states; About card and grid unchanged; About CTA focus `solid 3px`; deep links, navbar clicks, and footer link clicks to `#about`/`#services`/`#approach`/`#contact` left every h2 below the navbar, inside the viewport, and hit-testable; overflow 0; 0 console errors.
- Not checked: Safari/Firefox, physical trackpad momentum and touch devices, 390 mobile layout of the new footer, screen reader.

## Contact ribbon marquee and seam (2026-12-12, latest)

- `npm run build`: 0 errors, 0 warnings. `git diff --check` passes. `ribbon-x` no longer appears anywhere in `src`.
- At 1440 with no scrolling, the ribbon text moves from translateX -81.2px to -128.1px within 1s. The computed font is `"Pixelify Sans", monospace`, and `document.fonts.check` confirms weight 700 is loaded. With reduced motion, the transform stays `none`.
- Loop: the text is 3748px wide and one repeat is 468.49px. The -50% end point (-1874.15px) equals 4 repeats, so the last frame matches the first.
- Seam: the straight `#contact` top edge stays inside the rotated ribbon band at both ends. Margins (left/right): 14.9/20.9px at 1440, 5/22px at 1032, 3.6/26.6px at 768, 10.2/23.8px at 390. Screenshots at 1440 and 390 show no wave peak and no visible line.
- The footer wave is kept. Overflow 0, 0 console errors.
- Known gap: there is no pause control (WCAG 2.2.2, Level A), by owner decision.

## Snap glide easing and wave-free About landing (2026-12-12, later)

- `npm run build`: 0 errors, 0 warnings. `git diff --check` passes. No `wheel` or `touch` listeners.
- Gesture stopped at 30% of each zone, before and after:
  - 1440 About to Services: native smooth scroll took 766ms with a 97px/frame peak; the glide takes 833ms with a 34px/frame peak.
  - 1440 Hero to About: 367ms and 40px/frame before; 433ms and 14px/frame after.
  - 1032: 483ms/20 and 1100ms/40. 768: 433ms/16 and 917ms/37.
  - Frame p95 is 17.7ms or lower in every run.
- Landings are exact. During the glide, the Services title and cards 1 to 3 only progress forward, and the title completes before card 1 starts.
- A second gesture mid-glide is followed (1563 to 703, and it stays). Nav links to `#services` and `#approach` land `ok`. 0 errors.
- Snapping up to About lands with the wave below the fold: wave top 900.0, 768.2, 1376.4, and 1024.6 against viewport heights 900, 768, 1376, and 1024. Before, the wave showed about 124px at 1440.
- Accepted: the Services title and each card animate over 7 to 10 glide frames.

## Scrollend section snap (2026-12-12, later)

- `npm run build`: 0 errors, 0 warnings. `git diff --check` passes. No `wheel` or `touch` listeners, and no new `preventDefault`.
- `Input.synthesizeScrollGesture` on `/` and `/en/` at 1440, 1366, 1032, and 768, both zones, stopping at 10/30/70/90% going down and up: all 16 combinations land exactly on Hero y0, About (h2 289/266/537/255), or Services (h2 227/226/216/119).
- Scroll traces show only the snap reversal, after the gesture ends.
- Holds, Approach, and Contact stay still for 1.5s.
- Nav, footer, and deep links land `ok` with no extra snap.
- Reduced motion: no snap.
- Inert checks pass. Overflow 0, 0 console errors, 0 long tasks.
- Frame p95: `/` 17.0 to 17.6ms; during a snap, 17.2 to 17.6ms. On `/en/` the regression trace measured 17.8 to 18.6ms on runs that crossed no snap zone. This was accepted as machine noise without an A/B check.
- Not checked: Safari's non-`scrollend` fallback, physical trackpad and touch.

## Services scroll-linked reveal and hold (2026-12-12, later)

- `npm run build && git diff --check` pass.
- Reveal under rAF sampling during `Input.synthesizeScrollGesture` at 1440×900 (143 frames down, 133 up) and 1032×1376 (196 down, 182 up):
  - Nothing is visible before the cover is 70% up.
  - The title reaches opacity 1 at 0.975 / 0.96, before card 1 starts at 1.001 / 1.009.
  - Cards enter in order, and opacity and translate match the scroll formula with 0px error.
  - All 6 cards are visible by the end of the hold, and scrolling up returns to an empty cover.
  - `transition-duration` is 0s. 0 reversals, overflow 0.
- `.services` holds at top 0 from y1710 to y2430 at 1440 (80svh). The h2 stays still for about 120svh including the `.services-intro` sticky.
- Screenshot grids inspected at both widths.
- `#services` landing at 1440, 1366, and 1032: nav and footer clicks, a fresh deep link, `#contact` to `#services`, and back/forward all land at h2 227/226/216. The title and cards 1–3 are at opacity 1 and translate 0, and focus moves to `#services`.
- Regression on `/` and `/en/` at 1440, 1366, 1032, and 768, normal and reduced motion (32 split runs):
  - Frame p95 17.5–17.7ms, 0 long tasks.
  - Inert sweep, About card and grid, CTA 3px, Approach notes, ribbon, overflow 0, and 0 console errors all pass.
  - Reduced motion is static, with the cards at 1/none.
  - At 768, card 1 is offset x34.6 below the title mid-reveal.
  - Deep, nav, and footer links pass, with one non-reproducing outlier: `/en/` 1440 reduced, footer `#approach` -130 once, then 227 in 3 retries.
- Not checked: Safari/Firefox, physical trackpad and touch.

## Native scroll and scroll-linked About reveal (2026-12-12, later)

- Reported issue: scrolling from Hero through About to Services was not smooth.
- Root cause 1: the section-stop wheel handler from the entry below. Chromium lets only the first wheel event of a trackpad/Magic Mouse gesture be cancelled (`Input.synthesizeScrollGesture`: 1 cancelable event, 56 uncancelable). `preventDefault` failed on the rest, and the clamping `scrollTo` fought the momentum. Scroll traces at 1440×900 repeated `270/296` about 35 times at the About stop, plus `1305/1330` and `245/270` at the other stops. The smooth `scrollTo` also replaced the finger's speed with a curve starting near zero (`767 792 793 797 805…`).
- Root cause 2: the About reveal was time-based. The card ran a fixed `760ms` transition once scroll passed 25vh, and the wash lagged scroll through a `140ms` transition. Neither followed scroll speed.
- No scroll library was involved. `package.json` is unchanged from `HEAD`, and lenis/locomotive/gsap were never in the repo.
- Why the earlier checks passed: Playwright `mouse.wheel` sends separate cancelable events, so the stops looked perfect. Use `Input.synthesizeScrollGesture` (mouse) for scroll checks.
- Fix: removed the stops (no wheel listener or `preventDefault` remains). The card and wash transforms are now computed from scrollY in the scroll handler, with no transitions. The scene grows to stage + `190svh`.
- Results:
  - `npm run build && git diff --check` pass.
  - Gesture traces 0→+1400, 270→+1800, and 1305→-1800 have 0 reversals.
  - Card and wash transforms match the scrollY formula in every frame (max error 0px over 72–130 frames); `transition-duration` is 0s.
  - Card rests at 171/148/408 with the grid unchanged.
  - About hold is 74/64/85svh before the cover top reaches the card bottom, and 60/48/76svh before the liquid edge does (1440/1366/1032).
  - Sticker plays once. WebGL draws only while About is visible.
  - Nav `#about` lands with the card live.
  - 16-run regression on `/` and `/en/` (4 viewports, normal and reduced motion): frame p95 17.4–17.7ms, 0 long tasks, the inert sweep passes, nav and footer links pass, fresh-load deep links and the hash change and back/forward to `#about` pass, ribbon OK, overflow 0, 0 console errors.
- Known edge case: re-entering the same `#about` URL while already on `/#about` fires no `hashchange`, so Chromium's native fragment jump lands under the cover (y 1721).
- Not checked: Safari/Firefox, physical trackpad and touch.

## Scroll-driven Services cover, section stops, and Contact ribbon (2026-12-12)

Section stops below were removed in the entry above.


- `npm run build && git diff --check` passed after each step: 0 errors, 0 warnings.
- Cover, 45 wheel steps of 60px: About card holds at 171/148/408 (1440, 1366, 1032) while `.services-cover` rises; cover top reaches 0 as the stage unpins; Services h2 ends at 227/226/216. No frame was bare canvas (5×6 elementFromPoint grid). Scrolling up uncovers About. Reduced motion and 390×844 keep the static `.about-drip` (112 and 56 px).
- Native scroll-snap trial (reverted): proximity pulled a single 150px wheel from Services back to Services, and a snap on About pulled 100px wheels back to About.
- Stops, bursts of 15–30 wheel steps of 120px: Hero, then About (y 270/231/413/308 at 1440/1366/1032/768), then Services, Approach, and Contact tops at 0; going up the same in reverse, then Hero on the next burst. Three slow 100px notches inside Services move 300px freely. PageDown from Hero stops at About.
- The first regression found a skipped About stop at 1366. A 516ms long task from the vinyl WebGL mount on the About stop delayed wheel events past the gesture gap (confirmed by removing the canvas). After the logo mount moved to idle and the gate switched to `event.timeStamp`, there were no long tasks during scroll, and three consecutive bursts stopped at About, Services, and Approach at every viewport.
- Ribbon at 1440×900 and 1032×1376: background `rgb(57, 113, 184)`, rotated -2deg, white Seventies text, `aria-hidden`, `animation-name: none`. translateX is constant after a 1s pause and changes by 41–70px after a 200px scroll; reduced motion stays at 0. The ribbon crosses the Contact top and clears the last Approach card and the Start here sticker.
- Regression on `/` and `/en/` at 1440×900, 1366×768, 1032×1376, and 768×1024, normal and reduced motion (16 fresh-context runs): inert sequence correct; About card and grid unchanged; CTA focus `solid 3px`; deep links, navbar clicks, and footer link clicks all land with headings visible; overflow 0; 0 console errors.
- Not checked: Safari/Firefox, physical trackpad and touch momentum (the touch path clamps on scroll instead of cancelling input), screen reader.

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
