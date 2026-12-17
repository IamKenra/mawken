# Mawken Website Refactor Backlog

Status: English site and About Three.js logo retained; Approach uses supplied alpha WebM with scroll seek and poster fallback. Other browsers, physical devices and final publication approval remain open.

Source of truth: `/Users/iam/mawken-website-handoff.md`, with current repository behavior documented in `_note/PROJECT_MEMORY.md`.

## Goal

Refactor the single-page English site into one continuous transformation story: an idea or product becomes a brand ready for market. Keep semantic HTML/CSS as the content layer. English is default at `/`; `/en/` remains as a compatibility route. Indonesian mode has been removed.

## Decisions recorded

- Keep single-page structure and navigation: `About — Services — Approach — Contact`. Services follows About directly; the standalone “The transformation” section is no longer rendered.
- Do not add `Start a Project` navigation button.
- Use `Services`, not `Capabilities`.
- The standalone About logo uses vanilla Three.js at the user's request. Prototype a separate transformation-story scene only if greybox proves its pacing and performance. React Three Fiber is not justified without a React runtime.
- Keep Three.js limited to the existing About logo. Keep copy, navigation, services, approach stages and contact content in semantic HTML/CSS; Approach video is decorative.
- Use one normalized progress value (`0–1`) as the shared source for scene, chapter, copy, and background state.
- Add reduced-motion, WebGL failure, and static-state fallbacks from the beginning.
- Treat timeline ranges, final art direction, final copy, model, and mobile fallback as provisional until greybox review.
- Keep the almond milk bottle as an illustrative transformation example, not Mawken's market specialization.

## Work queue

### 1. Narrative specification

- [x] Define current rendered sections: Hero / Promise, About / Gap, Services, Approach, Contact, Footer. The Outcome section was removed on 2026-12-12. Standalone Transformation Story was removed; any future version awaits greybox review.
- [x] Draft English copy for About, Services, Approach, and Contact; review and approval still pending. Indonesian draft was removed with `/id/`.
- [ ] Map each chapter to business message, DOM state, visual state, progress range, hold duration, and navigation anchor.
- [ ] Decide whether the almond milk example is fictional, neutral, or presented as a mini case study.

### 2. Greybox structure

- [x] Refactor `src/components/HomePage.astro` into English-only semantic sections; the initial standalone transformation section was subsequently removed.
- [x] Replace Approach-only canvas/CSS-bottle prototype with scroll-seeked video, transparent poster and four semantic process stages without changing section structure.
- [ ] Preserve working anchors, keyboard navigation, focus behavior, and direct route URLs.
- [ ] Validate desktop and mobile composition before production 3D work.

### 3. Shared story state

- [ ] Centralize chapter ranges and scene parameters in one configuration.
- [ ] Add normalized scroll progress independent of raw pixel positions.
- [ ] Keep scene updates outside per-frame React state; current project has no React runtime.
- [ ] Synchronize DOM chapter visibility and visual state with the same progress value.

### 4. Three.js visual layer

- [ ] Decide vanilla Three.js integration after greybox review.
- [ ] Start with primitives: cylinder bottle, plane label, box packaging, HTML marketing and digital surfaces.
- [ ] Add deterministic camera/object state driven by normalized progress.
- [ ] Measure payload, decode, GPU, memory, and battery behavior before adding final assets.
- [ ] Integrate optimized GLB only after story pacing and mobile composition are approved.

### 5. Resilience and accessibility

- [ ] Add static fallback for WebGL initialization or asset failure.
- [x] Add reduced-motion/short/narrow/static Approach stages and transparent poster fallback that preserve the process text.
- [ ] Keep normal scrolling; do not hijack wheel, touch, or keyboard input.
- [ ] Verify contrast, focus, heading order, readable copy, and minimum `44px` interaction targets.

### 6. Production assets and optimization

- [ ] Produce premium stylized bottle model with stable node names and label morph target.
- [ ] Export and validate GLB, textures, morph targets, and animation clips.
- [ ] Optimize textures and geometry only after measuring real device behavior.
- [ ] Test iPhone Safari, mid-range Android, slow network, reduced motion, and both English routes.

### 7. Approach video candidate

- [x] Document SUPALOVE Remotion storyboard and transparent-background target in `_note/APPROACH_VIDEO.md`; this is planning, not website integration or approval of fabricated assets.
- [x] Approve `src/assets/plain bottle.png` as opening example; it is intentionally a different bottle from `supalove.png`. Explain the general process from product without identity to a brand ready to be known through branding and digital marketing, not a physical bottle transformation or historical SUPALOVE case study.
- [x] User approved isolating the visible logo from `src/assets/sticker bottle.jpeg` for concept animation; JPEG edges remain clipped, so do not invent missing artwork.
- [ ] Define companion packaging and website references or approve their illustrative concepts; transparent logo/full label artwork still unavailable. User confirmed SUPALOVE is their product and approved its photo; do not re-request ownership proof. Clarify origin of separate plain-bottle image if needed for publication. Do not use rejected Blender model.
- [ ] Confirm Remotion licensing before commercial embedding or automated rendering.
- [ ] Prototype short alpha VP9 and reversible seek with approved visuals; review before full animation. Safari/Firefox and fallback remain open.
- [x] Integrate the user-supplied 16 s WebM, final-frame transparent poster and honest HTML stage copy into `#approach`; remove Approach Three.js, retain About Three.js. Visual source fidelity is the supplied file, not a claim of published website work.
- [ ] Verify alpha/seek in actual Firefox and WebKit/Safari and on physical devices before claiming cross-browser support; audit all-frame edge quality if the source video changes.

- [ ] **Deferred: Approach Three.js + GLB alternative.** Explore rebuilding the four WebM scenes with separate GLBs for the plain and finished bottles, label/identity and website concept. Use the video as a visual reference, not as a source of 3D geometry. Keep reversible scroll, HTML stages, a static fallback and the separate About scene. Requires its own approval and mobile performance check; no 3D implementation in this change.

## Current risks

- Development currently prioritizes desktop view. Mobile visual refinement is postponed; preserve page-scroll access and no horizontal overflow in the meantime. Existing mobile navbar/Hero crowding remains open.
- Current site direction remains playful 1960s retro. Approach-only product scene is an illustrative prototype; any premium cross-page story direction requires separate approval.
- Final 3D quality and mobile performance are unknown until real assets and devices are tested.
- Existing contact method, final copy, product-example framing, and asset hosting remain undecided.

## Progress log

- 2026-12-17: Removed the yellow Approach frame and enlarged the product. The poster now stays hidden during video seeks. Both routes passed Chromium scroll and fallback checks; see `_note/VERIFICATION.md`.

- 2026-12-17: Rebuilt only `Body` and `Lettering` in the About GLB from the full-resolution logo. File size fell from 4,169,248 to 1,963,856 bytes. Build and Chromium checks recorded in `_note/VERIFICATION.md`; no UI or animation changes.

- 2026-12-17: Completed About-only GLB conversion. Replaced runtime contour tracing and geometry construction with a lazy, named-part GLB. Build, asset checks and Chromium interaction/fallback checks passed. Follow-ups listed separately in `anti-slop/audit-003-2026-12-17.md`; transformation-story tasks unchanged.

- 2026-12-14: Integrated the latest supplied VP9 alpha video into the Approach yellow square: video/poster fill frame minus border, native scroll seeks four measured chapter intervals in both directions, copy and `Website concept` follow the HTML stage, and media/reduced-motion/mobile/short-screen states retain poster and all stages. Chromium production-build checks on `/` and `/en/` passed targeted viewport, scroll, keyboard, zoom, failure and fallback scenarios; Firefox/WebKit and physical hardware remain unverified. No source assets overwritten.
- 2026-12-13: Replaced only the Approach list slot with a native-scroll illustrative almond-milk bottle; existing section grid, sticker and typography stay. Four right-column title/paragraph states follow Clarify, Build, Launch, Evolve; reduced motion and narrow/short layouts show semantic stage text and a CSS bottle. Playwright checked both routes across normal/reduced viewports; model/label are concept artwork, not official SUPALOVE packaging or client work. Source asset remains untouched; production artwork and device/browser checks remain open.
- 2026-12-12: The Contact ribbon is now a continuous Pixelify Sans marquee. There is no pause control by owner decision, which leaves a WCAG 2.2.2 gap; reduced motion stops it. The Approach-to-Contact wave was removed so the straight seam sits under the ribbon.
- 2026-12-12: The section snap now glides with an easeInOutSine curve (duration based on distance, no cap) instead of native smooth scroll. The peak on About to Services dropped from 97 to 34px/frame at 1440. Snapping up to About lands before the wave appears.
- 2026-12-12: Added a snap after scrolling stops (`scrollend`) for the Hero to About and About to Services zones: past 20% going down commits to the next section, below 80% going up returns. No mid-gesture interception.
- 2026-12-12: About to Services now mirrors Hero to About. An empty liquid cover rises first, then the Services title, then the service cards slide in from the right one by one, all driven by scroll position. Services holds natively (sticky with an `80svh` spacer). `#services` links land with the reveal complete. Playwright regression passed on both routes at four viewports in normal and reduced motion.
- 2026-12-12: Fixed rough scrolling from Hero through About into Services. Root causes: the gesture-stop wheel handler fought uncancelable trackpad momentum (jitter and braking), and the About reveal was time-based (a `760ms` card transition and a `140ms`-lagging wash). Removed the stops so scrolling is fully native. The reveal is now driven by scroll position over `35svh`, followed by a `55svh` About hold. Verified with `Input.synthesizeScrollGesture`, because Playwright `mouse.wheel` sends only cancelable events and hid the bug.
- 2026-12-12: Replaced the About-to-Services flood and auto-scroll anchors with a scroll-driven cover: Services and its liquid edge rise over the pinned About card with the scroll. Added gesture-based section stops at About, Services, Approach, and Contact (native scroll-snap was tried and rejected). The vinyl scene now mounts on idle when the intro is active, so its first render no longer splits a scroll gesture. Added a scroll-driven `#Contact Us Miaww` ribbon on the Contact wave. Build/diff and Playwright regression passed on both routes at four viewports in normal and reduced motion.
- 2026-12-12: About to Services now anchors like Hero to About: a shorter hold (scene = stage + 75svh), the flood snaps About away and smooth-scrolls to Services, and scrolling up returns to About with an 800ms input hold so momentum does not overshoot to Hero. The Outcome section was removed. Contact and the footer became one block: a Butter Contact section with a wave edge and `Start here` sticker, then a blue footer with three columns, a copyright line, and a cropped white Seventies `mawken` wordmark. Build/diff and Playwright passed on both routes at four viewports in normal and reduced motion.
- 2026-12-12: Replaced the scroll-driven drip with a liquid Canvas flood inside the pinned intro scene: it follows scroll, then covers About on its own past a threshold and reverses on scroll up (scene +45svh). The static blue drip remains for reduced motion, no-intro mode, and cards taller than the screen. Services and Approach now use About-style stickers (`Our Services`, `Our Approach`) and Sage-shadow h2 at About size; O and S use the fallback font because the Seventies file lacks them. Build/diff and Playwright passed on both routes at four viewports in normal and reduced motion.
- 2026-12-12: Added a scroll-driven liquid blue drip edge between About and Services (static under reduced motion). Above `820px`, Services and Approach are now mirrored: a sticky intro on the left with uniform cards on the right, and the reverse for Approach. Sticky applies only when the viewport is at least `36rem` tall. The Services corridor photo was removed. Fresh deep links to Services and Approach now land exactly in intro mode. Build/diff and Playwright passed on both routes at four desktop/tablet viewports in normal and reduced motion. Mobile redesign postponed.
- 2026-12-12: About fixes. Sticker now has a solid black `0.1em` stroke with no shadow. CTA uses the Hero button font in place of `Pixe Space`. Removed the bottom stripe gradient. The vinyl was enlarged to about 96% of the slot after a ratio audit (previously about 73%). The popped MawKen logo follows the pointer while hovered. Added floating 3D music notes and twinkling four-point sparkles. Grid and slot sizes are unchanged. Build/diff and Playwright passed on both routes across four viewports in normal and reduced motion, with touch and fallback also checked. Finding: Poppins and Comfortaa are declared but not loaded site-wide.
- 2026-12-12: Redesigned About as a retro record release. Removed the visual frame; the original Mawken logo with MawKen lettering is now true extruded 3D from traced PNG contours, lying flat on a spinning vinyl label and lifting out to a 3/4 angle on hover (auto pop-out on touch, still frame under reduced motion). New record-themed copy from existing facts, `Pixe Space` CTA, retro shadows and bottom stripes; grid and element order unchanged. Contour tracer has an assert self-check. Build/diff and Playwright MCP passed on both routes across four viewports. Lazy chunk 567,415 bytes; `Pixe Space` font file still missing.
- 2026-12-12: Replaced the About visual placeholder with a lazy Three.js matte-clay cat logo traced from the PNG exterior, shallow raised lettering texture, blinking/glancing eyes, twitching right ear, squash-bounce, orbiting pencil/package/price tag/pixel cursor/star, and yarn ball/thread. Static optimized logo remains visible during load or WebGL failure; reduced motion draws a still frame. Card dimensions and content grid unchanged. `three@0.187.0`; About chunk 569,307 bytes versus initial page script 29.2 KiB, Vite warns over 500 kB. Build/diff and Playwright MCP checks passed on both routes at desktop, tablets and phone in normal/reduced motion; fallback, forward/reverse, CTA focus, and overflow checked. Raster contour is approximate and text is a textured plane; no cursor interaction, GPU profiling, physical devices, or other browsers. `npm install` reported 12 audit advisories; no automatic upgrades.
- 2026-12-12: Positioned the About card (not its heading, copy, CTA, or visual) at viewport center when it clears the navbar/sticker; otherwise retain safe top spacing and page-scroll access. Both routes passed build/diff and Playwright MCP checks at desktop, tablet portrait, and phone widths, including anchors, forward/reverse, CTA focus, reduced motion, and no horizontal overflow. “The transformation” remains removed, with Services directly after About. One `/en/#services` reduced-motion deep-link sample settled above its target; investigate separately. Physical devices and other browsers not checked.
- 2026-12-11: Corrected missed iPad Pro 13 portrait width `1032px` by extending About centering/visual rules to `1100px` portrait. Before: card center offset −200.38px at 1032×1376; after: +0.12px on `/` and `/en/`, screenshots inspected. Build passed; Playwright MCP checked 768/834/1024px portraits, 1376×1032 landscape, short-height access, transition/reverse, CTA focus, reduced motion, and no horizontal overflow. Physical device/other browsers not checked.
- 2026-12-11: Extended About card portrait centering and 220px visual cap through 1024px, covering iPad 834px and 1024px while preserving two columns above 820px and desktop landscape. `npm run build` passed; Playwright MCP on both routes measured center offsets within 0.23px at four portrait sizes, with short-height scroll access, reverse, reduced motion, focus and no horizontal overflow. Physical tablets/other browser engines not checked.
- 2026-12-11: Removed the fixed 701px intro activation cutoff after Playwright reproduced missing Hero–About animation in non-maximized desktop windows; Hero-fit safety remains. On tablet portrait 600–820px the About visual is capped at 220px and the card vertically centered when it fits, while landscape retains desktop composition. Build/diff passed; Playwright MCP checked both routes at desktop-short, portrait, landscape, reduced-motion, reverse, focus and native-scroll states. Physical devices and other browser engines not checked.
- 2026-12-11: Restored the Hero–About blue sweep at ordinary desktop heights by letting the sticky intro stage grow around the whole About card and moving the wash by viewport height rather than stage percentage. Native page scroll exposes lower card content without inner scroll; the normal-flow blue field remains through tablet 820px. Build/diff passed; Playwright MCP checked both English routes at five sizes with normal/reduced motion, including reverse, `#about`, resize, scroll access, and no horizontal overflow. Desktop priority remains; mobile polish deferred.
- 2026-12-11: Restored full-width Primary-blue backdrop behind About in normal page flow, through bottom spacing and the `820px` tablet breakpoint. Hero remains Canvas; active intro still uses its blue wash. Build and diff checks passed; Playwright MCP checked both English routes at five viewport sizes with normal/reduced motion (20 states), including page-scroll access without inner or horizontal scrolling. Desktop remains prioritized; mobile polish deferred.
- 2026-12-11: About top spacing now belongs to shared content wrapper; removed inner card scrolling and intro height cap. Intro runs only when both Hero and full About card fit; otherwise page scroll exposes CTA and visual. Build/diff checks passed; Playwright MCP checked both English routes across desktop and minimum-safety mobile sizes with normal/reduced motion. Desktop development prioritized; mobile polish deferred.
- 2026-12-11: About changed from three columns with a stock workspace photo to two columns: existing heading, paragraphs, CTA together and an empty, labeled 1:1 visual container awaiting the animated 3D logo. Stacks at `820px` and below; card identity retained. `npm run build && git diff --check` passed; Playwright MCP checked `/` and `/en/` across six widths and two motion settings for spacing, focus, inner scroll, and overflow. 3D asset/animation not built.
- 2026-12-11: Widened shared desktop content/footer grid from `1080px` to `1140px`, keeping the scrolled navbar's `1080px` cap and mobile side gutters unchanged. Build and `git diff --check` passed; Playwright MCP verified both English routes at six widths in normal/reduced motion, including section/footer alignment, label clearance, and no horizontal overflow.
- 2026-12-11: Removed Indonesian route, content, language toggle, and sitemap entry. Desktop About sticker type/stroke increased by 50%; shared content and footer width capped at `1080px`. Build and focused Playwright MCP checks passed on `/` and `/en/` at desktop and mobile widths; full story greybox remains pending.
- 2026-12-08: About overlay now triggers at 25% viewport progress, reverses at 20%, and direct `#about` navigation targets 25%.
- 2026-12-08: About label changed to `About Us` on both routes. Added local `src/assets/FontsFree-Net-ss1.ttf` as `Seventies`, rotated sticker styling, and scroll-triggered sticker entrance with reduced-motion fallback. Build and `git diff --check` passed; browser verification remains pending.
- 2026-12-07: Read and accepted handoff direction for discussion.
- 2026-12-07: Confirmed proposed structure and documented vanilla Three.js recommendation.
- 2026-12-07: Created backlog and aligned repository documentation.
- 2026-12-07: Implemented initial semantic rework, `Approach` stages, English default `/`, `/en/` compatibility, and Indonesian `/id/` (later removed on 2026-12-11). Greybox and final copy approval pending.
- 2026-12-07: Restored original text-only Hero design and Creative/Digital highlight on all routes. Kept new story structure below Hero.
- 2026-12-07: Updated Hero jargon to Brand to Market Studio language while preserving original visual treatment, layout, and motion.
- 2026-12-07: Highlighted `brand to market` with the former Creative treatment and kept `digital` with the former Digital treatment.
- 2026-12-08: Rebalanced Hero to `18ch` heading width and `0.9em` brand highlight on small screens; verified browser composition at `1440`, `820`, `390`, and `320px`.
- 2026-12-08: Recalibrated Hero highlight padding and added three staggered star ornaments.
- 2026-12-08: Kept Digital's primary fill, removed inner bouncing boxes, and retained two outer pixel boxes with smooth orbit easing. Browser verification remains pending.

## Verification required before marking refactor complete

- `npm run build`
- Focused repository tests, if present
- Browser checks for both `/` and `/en/`
- Desktop and mobile layout checks
- Keyboard/focus and reduced-motion checks
- WebGL failure/static fallback checks
- Real-device performance checks before final GLB integration
