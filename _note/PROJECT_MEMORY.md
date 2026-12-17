# Project Memory

## Project

- Name: Mawken.
- Type: static Astro company profile site.
- Business: tech, digital, and creative agency.
- Goal: build trust, explain capability fast, drive future contact action.
- Primary audience: potential clients.

## Stack

- Astro static output.
- Plain Astro with Tailwind CSS v4 utilities and a small custom CSS layer.
- Motion package installed for lightweight interaction.
- Tailwind is integrated through `@tailwindcss/vite`; custom CSS remains for JavaScript state, intro transitions, decorative geometry, and parallax.
- No React runtime.
- About retains its isolated vanilla Three.js vinyl-and-logo visual. Approach uses a paused, scroll-seeked VP9 alpha WebM with a transparent poster; no React runtime.

## Commands

- `npm run dev` - start local Astro dev server.
- `npm run build` - run `astro check` and `astro build`.
- `npm run preview` - preview built site locally.
- `npx astro build` - direct static build check used during development.

## Source Files

- `_note/design.md` - design spec and Figma-derived dimensions.
- `AGENTS.md` - repo guidance and verified commands.
- `src/layouts/BaseLayout.astro` - SEO layout and metadata.
- `src/components/HomePage.astro` - shared English homepage component.
- `src/scripts/home.js` - Motion entrances, parallax, navbar border state, threshold-triggered Hero–About overlay, and near-viewport dynamic import of the About logo.
- `public/models/about-logo.glb` - editable About scene with embedded groove and normal maps. Keep named pivots when editing; validate with `node src/scripts/about-logo.check.mjs`.
- `src/scripts/about-logo.js` - lazy `GLTFLoader`, camera, lights, shadows, interactive animation and reduced-motion still. `home.js` retains the static image on mount failure.
- `src/components/ApproachProduct.astro` - frameless video/poster slot and illustrative disclosure; `src/assets/supalove-product-story-poster.png` is a transparent final frame.
- `src/scripts/approach.js`, `approach-progress.js` - native-scroll stage/video synchronization and pure reversible timeline; checks `node src/scripts/approach-progress.check.mjs` and `node src/scripts/approach-video.check.mjs`. The Approach Three.js renderer was removed; About's renderer remains.
- `src/pages/index.astro` - English default route.
- `src/pages/en/index.astro` - English compatibility route.
- `src/styles/global.css` - Tailwind import, Mawken theme tokens, local Seventies font registration, custom state/animation CSS, and responsive styling.
- `src/assets/logo_blue.png` - single permanent navbar logo; blue at the top and filtered white inside the scrolled blue dock.
- `src/assets/logo_white.png` - retained legacy logo variant; not rendered by the current homepage.
- `src/assets/editorial/` - three local Unsplash placeholder images used for layout exploration.
- `_note/IMAGE_CREDITS.md` - source IDs, provisional credits, license link, and replacement warning for placeholder photography.
- `_note/VERIFICATION.md` - build/browser checks, interaction evidence, and verification limits.
- `src/content/site-content.ts` - English narrative content.

## SEO Status

- `lang` is `en` for `/` and `/en/`; `/id/` is no longer built.
- Canonical URLs generated from `Astro.site`.
- Current site URL: `https://mawken.com`.
- Open Graph and Twitter Card metadata implemented.
- `og:locale` set per route.
- `hreflang` alternates include `en` and `x-default`, both at `/`; there is no `id` alternate.
- JSON-LD `Organization` implemented.
- `public/robots.txt` exists.
- `public/sitemap.xml` lists only canonical `/`; `/en/` is a compatibility route.
- Placeholder contact email: `hello@mawken.com`.
- Placeholder OG image: `public/og-image.svg`.

## Design Decisions

- Current implemented visual style: playful 1960s retro.
- Planned narrative direction: one continuous transformation story from idea/product to market-ready brand, with premium stylized product storytelling evaluated through a greybox before production work.
- Avoid generic SaaS gradients, glassmorphism, dense corporate layouts, childish cartoon treatment.
- Handoff direction is a meaningful visual change from the current retro/editorial implementation; do not treat it as approved production art direction until greybox review.
- Palette:
  - Canvas: `#fbfcee`.
  - Ink: `#343b1b`.
  - Primary: `#3971b8`.
  - Butter: `#f6e6a5`.
  - Sage: `#c8d69b`.
- The logo remains permanently at the navbar's left edge. At the top it is blue over the transparent navbar; after scrolling, the navbar becomes `#fff`, the dock becomes Primary blue, and CSS filters the logo white.
- Body background is flat Canvas `#fbfcee`; previous radial/grid texture removed.
- Design dials: ENERGY 3 / RHYTHM 3 / MOTION 2.
- Page composition retains varied editorial arrangements inside a shared `section-shell` maximum width of `1140px` for Hero, About, remaining sections, and footer. At `1440px` and above, this is `60px` wider than the unchanged scrolled navbar (`1080px` maximum), and `60px` narrower than the former `1200px` grid.
- Navbar is fixed over the page and reserves no layout height. One accessible logo link remains permanently at its left edge; there is no Hero logo, duplicate logo, or DOM reparenting.
- At scroll position zero, card background, outline, divider, shadow, and dock background are transparent; the logo remains blue while navigation stays visible.
- When `window.scrollY > 0`, the navbar restores its white card, `#bfc1b1` lines, offset shadow, and `100px × 70px` Primary-blue logo dock. The same stationary logo is filtered white only while scrolled.
- Navbar transitions width over `440ms`; surface, dock, and logo filter states use `260ms`. Top-state maximum width is `1440px`; desktop scrolled maximum is `1080px` (75%). A fluid intermediate cap preserves navigation fit, and widths at or below `820px` remain full available width.
- Navbar height: `70px`; radius: `20px`; it is a direct child of the layout slot, not wrapped in `<header>`.
- Logo source is `src/assets/logo_blue.png`, a `1537×1023` RGBA PNG. Astro emits a `306×204` WebP for the navbar rather than the former `68×43` raster, preventing blur when enlarged.
- Transparent top-state logo is 150% of docked width: `102px` with intrinsic height about `68px`. Its link area is `127×70px` with `24px` left padding on desktop, and `119×70px` with `16px` left padding at `820px` and below. Navbar overflow is visible in this state to prevent clipping.
- Scrolled logo returns to `68px` wide with intrinsic height about `45.3px`; the blue dock is `100×70px` on desktop and `82×70px` at `820px` and below, with no left padding. Scrolled navbar overflow is hidden to preserve the card radius.
- Visible `Mawken` text remains removed from navbar.

## Motion Status

- Package: `motion`.
- Current imports in `src/scripts/home.js`:
   - `animate` from `motion/mini`.
   - `inView`, `scroll`, and `stagger` from `motion`.
- Current animations:
    - Navbar entrance.
    - Hero item stagger entrance.
    - Hero highlight fill reveal for `Creative` and `Digital`.
    - Hero star and pixel-corner reveal. Hero has no logo or supporting visual.
    - Sticky Hero-to-About overlay tied to scroll position: Hero stays opaque and stationary. Over `35svh` of scroll, the Primary wash rises and the About card eases in from below the fold, with no transition or timed animation, so reversing is exact. The scene stays at least `205svh`; when the card is taller, it grows with the sticky stage to leave scroll room before Services.
    - Section component entrance on first viewport entry.
   - Service card stagger on scroll.
   - Proof note stagger on scroll.
   - Subtle visual-only parallax via `data-visual-parallax`; body text no longer moves with scroll.
   - CTA press feedback.
- `prefers-reduced-motion` disables Motion behavior.
- Normal document flow is the default without JavaScript. The full-width Primary-blue `.about-field` starts after the Canvas-colored Hero and extends beyond the About card through its bottom spacing, including at the `820px` tablet breakpoint. Intro enhancement (`html.intro-ready`) activates with motion allowed when the Hero fits the viewport; at heights up to `700px`, the existing `64px` fallback Hero padding must also fit. There is no fixed `701px` activation threshold. The About card no longer has to fit inside one screen. When active, `.about-field` becomes transparent; the blue wash moves by viewport-height increments inside a sticky stage sized to contain the full card plus top/bottom clearance. The scene grows with the stage while retaining its original minimum `205svh` duration; page scroll exposes the card's lower content. Reduced motion, Hero-too-tall fallback, and resize use normal document flow.
- About anchors and direct `#about` URLs move to the 25% trigger and open the overlay. Direct fragment loading is re-synchronized after native browser anchor restoration whether the module initializes before or after `load`. About-link activation focuses the card; hidden About and covered Hero controls are made inert as appropriate.
- `html.motion-ready` hides animated targets before entrance; removed when reduced motion is active.
- Inline fallback removes `motion-ready` after 2.5 seconds if the Motion module fails before initialization completes, preventing permanently hidden content.
- CTA press feedback uses CSS `:active`; duplicate JavaScript pointer listeners were removed.
- Intro CSS transitions do not use permanent `will-change` hints.
- Below-hero sections use native CSS `content-visibility: auto` with `contain-intrinsic-size`.

## Planned Story Refactor

- English is now default at `/`; `/en/` remains an English compatibility route with the same canonical URL.
- Indonesian route and language toggle are removed; keep `About — Services — Approach — Contact`.
- Do not add `Start a Project`; existing `Contact` remains the action entry point.
- Current rendered order: Hero / Promise, About / Gap, Services, Approach, Contact, Footer (The Outcome removed 2026-12-12). The standalone “The transformation” section and its dedicated copy, CSS, and entrance animation are removed; a future transformation story remains provisional greybox work.
- Transformation chapters: Unbranded Product, Strategy and Direction, Logo and Identity, Packaging, Marketing, Website and Sales Systems, Ready for Market.
- Keep copy, navigation, service content, approach, digital mockups, and contact content in semantic DOM. Use Three.js only for product objects and selected depth layers.
- Drive scene and DOM chapter state from one normalized progress value (`0–1`). Keep timeline ranges provisional until greybox validation.
- Add reduced-motion, WebGL failure, and static-state fallbacks from the start.
- Track remaining work in `backlog.md`; an Approach-only illustrative greybox now uses four stages and a lazy Three.js bottle. Production artwork, confirmed brand rights, and mobile product-motion refinement remain open. Do not expand this into other sections without new approval.

## Hero Headline

- Hero design remains the original highlighted treatment; Brand to Market Studio copy appears on `/` and `/en/`.
- English Hero headline: “A brand to market studio for ideas, products, and digital experiences.”
- Supporting copy and CTA are English on both routes.
- Hero headline uses `max-width: 18ch` to balance the longer positioning phrase with the rest of the copy. Desktop and mobile type sizes remain `clamp(2.25rem, 4.8vw, 4.65rem)` and `clamp(1.9875rem, 9vw, 3.6rem)` respectively.
- `brand to market` is highlighted with Comfortaa, animated butter fill, solid outline, offset shadow, and three star ornaments because it carries Mawken's primary positioning. Its box uses balanced horizontal padding and `1` line-height so the text has breathing room inside the outline at desktop and mobile sizes.
- `Digital` is highlighted with hosted Google Font `Pixelify Sans`, animated primary fill, cream text, two outer pixel boxes, and offset shadow because it names a supporting capability. The two outer boxes orbit its highlight with smooth easing; no inner bouncing box remains, and reduced motion leaves the outer boxes static.
- Hero uses a `100svh` grid with symmetric viewport-relative padding rather than large top padding. It is text-only: centered original headline, supporting copy, and actions, with no brand logo or replacement visual.
- Hero eyebrow/tag removed from rendered hero.
- Previous `.arch-card`, `.sunburst`, `.badge`, and `MAKE WORK CLICK` copy were removed.
- Hosted font link and preconnects live in `src/layouts/BaseLayout.astro`.
- No local pixel font asset currently exists.

## Editorial Layout and Copy

- Current English narrative copy positions Mawken as a Brand-to-Market Studio without implying almond milk or F&B specialization.
- Current visual implementation remains playful 1960s retro while transformation-story layout is evaluated.
- Final About, Services, Approach, Contact, and product-example copy remain open and require a dedicated narrative pass.
- Generic capability-proof placeholder replaced by three honest working principles.
- Above `820px`, Services keeps its sticky intro on the left and uniform cards on the right. Approach retains its 1.2fr-left/0.8fr-right shell and Our Approach sticker; an enlarged VP9 alpha WebM sits directly on Canvas without a frame, with stage-specific HTML h2/paragraph on the right. Native scroll maps four equal chapter intervals to measured video cuts 0/2.6/7.6/13.9/16 s; last seek clamps to frame 479/30. Clarify shows a separate plain bottle, Build a visual-identity concept and finished SUPALOVE bottle, Launch two **website concepts** with a visible HTML disclosure, Evolve the finished bottle and invitation to discuss a product. This is an illustrative process, not SUPALOVE's documented project history, a published site, a client attribution, or a growth claim. Only motion-enabled desktop at least 46rem tall gets sticky paused-video seek; mobile, short viewports, reduced motion, JS-off and media failures show the transparent final-frame poster and four readable stages in normal flow. About's Three.js remains; source video/photos remain unmodified. Browser verification is limited to Chromium; Firefox/WebKit alpha/seek and real devices remain open.
- The Services corridor photo (`studio-corridor.jpg`) and the `visual.serviceAlt` copy are removed; the asset file stays in the repo unused. About's former workspace image and caption are no longer rendered.
- About to Services is a scroll-driven liquid cover (`html.cover-ready`). The intro scene is the stage height plus `190svh`: `35svh` reveals About (`REVEAL_SCROLL` in `home.js`), `55svh` holds it, then `.services-cover` (Services wrapped with a Sage back wave and Canvas front wave in `.liquid-edge`) is pulled up by `--intro-stage-height` (set on the root by `home.js`) and rises a full screen over the pinned About card, reaching the top as the stage unpins. The liquid moves only with scroll. About goes inert once the cover passes the card's layout bottom (offsets, not the transformed rect). The cover runs only when the whole card fits on screen; otherwise, under reduced motion, and without intro, `.about-drip` renders one static blue wavy edge.
- Services reveal (cover only): after the empty liquid cover rises, the Services title fades up (cover progress 0.7 to 0.95, in viewport heights), then each service card slides in from the right and fades in, one by one (card i from 1 + 0.08i to 1.25 + 0.08i; ease-out on a 6rem `translate`). `home.js` sets `--services-progress` on `.services-cover` from the scroll handler; `global.css` derives every value from it with `clamp()`, so there are no transitions and scrolling back reverses exactly. `.services` is `position: sticky; top: 0` with `content-visibility: visible`, and an `80svh` `::after` spacer on `.services-cover` gives a native hold. After the hold, `.services-intro` keeps its own sticky while cards 4–6 scroll up. `#services` links, deep links, hashchange, and history land at cover top + `0.65` viewport height (`SERVICES_REVEALED`), with the reveal complete and focus on `#services`. With reduced motion or the cover off, the static layout and the once-only Motion reveal remain.
- Section snap (intro only): `home.js` `snapAfterScroll` runs on `scrollend` (fallback: 150ms after the last `scroll`). It snaps only after scrolling has stopped, never during a gesture, because trackpads let only the first wheel event be cancelled and mid-gesture interception caused jitter. Zone A runs from the scene top to the About landing; zone B runs from where the wave above the cover (`.liquid-edge` top, floored) reaches the fold to the Services landing, so snapping back up shows none of Services. Going down, stopping past 20% of a zone glides to its end, otherwise back to its start. Going up, below 80% goes to the start, otherwise to the end. Direction comes from the last `scroll` delta. Holds, Approach, and Contact never snap. With reduced motion or the intro off, nothing snaps. This post-gesture snap is the only exception to the no-auto-scroll rule. Trade-offs: the snap waits for trackpad momentum to end, and a very hard flick that stops outside a zone still passes About. The glide is a rAF easeInOutSine (`glideTo`) lasting `300ms + 0.5ms/px` with no cap, so taller viewports with longer zones are not rushed. Native smooth `scrollTo` peaks near 4x its average speed (97px/frame on About to Services at 1440); easeInOutSine peaks near 1.6x. Each frame sets `scrollTo({behavior:'instant'})`. When `scrollY` drifts more than 2px from the value the glide last set, the visitor has scrolled, so the glide stops. `scrollend` is ignored while a glide runs.
- Scrolling is fully native: no wheel/touch listeners, `preventDefault`, auto-scroll, or snap. Forced section stops were built and removed (2026-12-12). Trackpads and Magic Mouse let only the first wheel event of a gesture be cancelled, so `preventDefault` failed on the rest and the clamping `scrollTo` fought the momentum: 25px jitter at each stop, and sudden braking from the smooth `scrollTo` curve. Native scroll-snap was also rejected: proximity pulled a 100–150px wheel back more than 230px, and fast flicks still skipped About. Only taking over scroll can stop a hard flick, which is the same failure. The long About hold is the trade-off. With the intro active, the vinyl WebGL scene mounts on idle after load, because its ~0.5s first mount dropped frames mid-reveal.
- A blue ribbon (`.contact-ribbon`, `aria-hidden`) tilted -2deg covers the straight Canvas-to-Butter seam at the top of Contact. Contact has no wave; the ribbon band hides the seam at both ends at every width. It shows `#Contact Us Miaww ♪` repeated 8 times in white Pixelify Sans 700, the same font as the Hero "digital" highlight. It runs as a continuous CSS marquee (`liquid-drift`, 40s linear infinite, about 47px/s at 1440). Shifting by -50% equals exactly 4 repeats, so the loop has no jump. Owner decision (2026-12-12): no pause control. This accepts a WCAG 2.2.2 (Level A) gap; reduced motion is the only way it stops.
- Services and Approach headings reuse the About title system: a `.section-sticker` (`Our Services` / `Our Approach`) in Seventies, white fill, `0.1em` black stroke, rotated -9deg above-left of the heading with a slight overlap, plus a `.section-title` h2 with the same Sage `0.05em` shadow and font-size as the About h2. The stickers stick on when revealed and stay static under reduced motion. `font-variant-ligatures: none` keeps the font's ligatures from dropping letters. The bundled Seventies file has no uppercase O or S, so those two letters use the fallback font; the user accepted this (option B) until a complete font file is supplied.
- Contact and footer form one joined block. Contact is a full-width Butter section whose wavy edge (`.liquid-edge`, drifting SVG, static under reduced motion) rises out of Canvas; it uses the Services sticker system (`Start here` sticker, Sage-shadow h2), a two-column grid above `820px`, the Primary mailto CTA, and the placeholder note. The footer is Primary blue with its own wavy edge rising out of Butter, three columns (Information with the footer line, Helpful Links with the four section links, Contact with the placeholder `hello@mawken.com`), a copyright and Back to top line, and a large white Seventies `mawken` wordmark with no stroke, cropped at the footer bottom by its own wrapper (`height: 0.62em; overflow: hidden`). Footer links have white focus outlines and `2.75rem` tap height; the columns stack at `820px` and below. The Market-ready Outcome section was removed.
- After load, a fresh deep link to a non-About hash in intro mode gets one instant corrected jump, because `intro-ready` grows the scene after the browser's initial anchor jump.
- About label reads `About Us` on `/` and `/en/`, uses local `src/assets/FontsFree-Net-ss1.ttf` registered as `Seventies`, and sits across the card's upper-left edge, outside the scrollable `.about-content`. On desktop above `1020px`, type is `clamp(3.3rem, 6.45vw, 5.55rem)` with a solid black `0.1em` stroke behind the white fill and no shadow; at narrower widths it remains `clamp(2.2rem, 4.3vw, 3.7rem)`. Rotation stays `-9deg`. Shared About content top padding and a viewport-safe left offset keep label separate from title and navbar. The card grows with content and has no internal scroll; `scroll-margin-top: 160px` protects direct About anchors. Sticker animates after the overlay settles and stays static under reduced motion.
- Desktop development is the current priority; mobile visual refinement is postponed. At narrow widths, minimum safety remains: content can be reached through page scroll, the two About columns stack, and no horizontal overflow.
- About now uses two internal columns at widths above `820px`: existing heading, both paragraphs, and CTA together on the left; a frameless, clipped, centered 1:1 visual slot on the right. At widths from `75rem`, the card alone caps at `62rem`, copy gains width via a `1.3fr / 0.7fr` grid, the heading uses `clamp(3rem, 3.9vw, 3.65rem)`, and the square visual stays within its column. No new pixel-based CSS values were added; the shared section shell remains `1140px`. At `820px` and below they stack. At `600–1100px` portrait, including iPad Pro 13 at `1032×1376`, the visual is capped at `220px` so the card fits typical tablet heights; the enhanced card is centered vertically at every viewport width when its upper edge clears the safe top spacing (at least `120px` on portrait tablets; existing desktop/mobile clearance otherwise). When it cannot fit safely, the card stays below the navbar and page scroll exposes its lower content. Only the card moves: its two-column grid and left-aligned copy above `820px`, stacked layout below, and full-size landscape visual stay unchanged. The container has a descriptive `role="img"` label. Its PNG logo fallback remains visible until the lazy Three.js canvas loads or whenever WebGL fails. The GLB stores a beveled blue head and raised cream MawKen lettering rebuilt from the full 1537×1023 PNG contours. Changing the fallback PNG does not regenerate the model. The logo lies flat on a spinning vinyl label, lifts out to a 3/4 angle on hover, sinks back on pointer leave, pops out automatically on `hover: none` devices, and renders one still popped frame under reduced motion. Rendering runs only while visible and the tab is active. Geometry traced from a raster PNG is approximate, not an official vector model. The visual slot has no border, radius, or background; the card background, border, radius, and shadow remain unchanged. About copy now uses a record-release theme from existing facts only; CTA `Tell us about your product` uses the Hero button font (`--font-sans`, 800) on Primary blue (white text 4.97:1); `Pixe Space` is unused. Vinyl fills about 96% of the slot; the popped logo follows the pointer while hovered; 3D music notes float from the record and four-point sparkles twinkle while the logo is out. No bottom stripe/gradient on the card. Poppins and Comfortaa are declared but never loaded, so system fonts render site-wide.
- Placeholder images do not represent Mawken's office, team, clients, or project work.
- Astro generates responsive WebP variants; hero image is eager and high priority, lower images are lazy.
- Unsplash page/API access was blocked during implementation; photographer credits in `_note/IMAGE_CREDITS.md` remain provisional and require browser confirmation before production.

## Completed

- 2026-12-17: Approach uses one `.is-ready` state on the media container. Once a decoded frame is available the poster stays hidden through seeks, including transparent frames. Only the loading, static and failed states use the poster. Build and targeted Chromium checks passed; see `_note/VERIFICATION.md`.

- 2026-12-17: Smoothed About logo contours and side normals in the GLB. Build and asset check passed. See `_note/VERIFICATION.md` for 4× comparisons and `anti-slop/audit-004-2026-12-17.md` for visual limits.

- 2026-12-17: Converted About geometry to one GLB. Asset and Approach checks, build, diff check and Chromium model tests passed. See `_note/VERIFICATION.md` and `anti-slop/audit-003-2026-12-17.md` for interaction limits.

- Created minimal Astro project.
- Added static routes (English `/` and `/en/` remain; Indonesian `/id/` was removed in the desktop refinement).
- Added SEO metadata, JSON-LD, robots, sitemap, favicon, and OG image.
- Implemented current navbar design (language toggle removed in the desktop refinement).
- Added `src/assets/logo_white.png` as navbar logo.
- Installed Motion and added first interaction layer.
- Build succeeded with `npx astro build` after Motion integration.
- Added highlighted hero headline and hosted Pixelify Sans.
- Removed hero artwork and parallax after simplifying first section.
- Added subtle section parallax and once-per-visit component entrance animations.
- Reworked copy and page layout around editorial photography, varied service rows, and explicit working principles; only English copy remains.
- `npm run build` succeeded after editorial layout and placeholder image integration.
- Local Astro dev server returned HTTP 200 for `/` and `/en/` after the redesign.
- `npm run build` succeeded (exit code 0) after the 25% Hero headline size reduction. Browser layout and interaction verification not run for this change.
- About overlay refinements completed: trigger and direct-anchor position use 25% viewport progress, reverse threshold uses 20%, About label changed to `About Us`, local Seventies font registered, and sticker entrance is tied to About visibility. Earlier `npm run build` and `git diff --check` passed; the original label revision was not browser-verified at that time.
- About label typography follow-up (before corner overlap): `npm run build` passed (0 errors, 0 warnings, 1 existing hint). Chrome 158 static preview checked white fill, Ink stroke, title spacing, and horizontal bounds on all three routes at `320`, `390`, `820`, and `1440px`, with motion enabled and reduced; all 24 states passed. A second pass increased type to `25.6–41.6px`, tilt to `-9deg`, and stroke to `2px`. Build and another 24 browser checks passed; minimum title gap `28.9px`, no card or page overflow. Final paint-order fix was visually checked in 24 route/width/motion screenshots and four animation phases at each of four widths on `/id/`; label remained readable with a minimum `28.8px` gap. Full interaction audit was not repeated.
- Corner-overlap follow-up: `npm run build && git diff --check` passed (0 errors, 0 warnings, 1 existing Astro hint). Playwright MCP checked `/`, `/en/`, and `/id/` at 320/390/820/1440px in normal and reduced motion: 24 settled About states passed, minimum label/title gap `20.4px`, minimum label/navbar gap `27.6px`, no horizontal overflow. At `320×740`, About CTA gained visible `3px` focus outline and scrolled into view inside the card; sticker entrance sampled on 320px stayed in viewport with no collision. Full Hero/navbar interaction audit was not repeated.
- Navbar scroll border change verified with `node --test tests/navbar-border.test.mjs` (1 passing test) and `npm run build` (exit code 0).
- Headless Chrome verified navbar top/scroll/back-to-top border colors on `/` and `/en/` at widths `1440`, `820`, `390`, and `320px`: no navbar dimension changes or horizontal overflow; shadow unchanged; keyboard focus visible. Reduced-motion scroll state also verified; no uncaught JavaScript exceptions during these checks. This verification covered navbar border behavior, not a full interaction audit.

- Hero–About trigger revision verified with `node --test tests/*.test.mjs` (2 passing tests) and `npm run build` (exit code 0).
- Focused headless Chrome checks on `/` and `/en/` at `1440×900`, `820×900`, and `390×844`: transition completes after scrolling stops, Hero opacity/transform unchanged, reverse works, About link opens and focuses the card, no horizontal overflow. At `320×740`, tall Hero correctly uses document flow. Direct `/en/#about`, runtime reduced-motion change, and short viewport fallback also passed; no uncaught JavaScript exceptions. Additional full-page click-through verification recorded below and in `_note/VERIFICATION.md`.

- Step 4 verification: `node --test tests/*.test.mjs` passed 2 tests; `npm run build` exited 0. Static preview tested with headless Chrome 156: 60/60 main checks passed across both routes and six desktop/mobile viewport sizes. Extra width samples, pointer click-through of all page links, Tab/Enter/Shift+Tab, direct About URL/history, reduced motion, resize, no-JavaScript fallback, restored-scroll navbar state, and half-size layout viewport also checked.
- Navbar/Hero/intro revision verified on static output in headless Chrome 156 for both routes at `1440×900`, `820×900`, `390×844`, and `320×740`. Card transparency/restoration, fixed overlay geometry, Hero image reveal, two-phase 50% transition, automatic completion, 40% reverse, anchors/focus, reduced motion, minimum `44×44px` navbar targets, and no horizontal overflow passed.
- Hero centering follow-up verified the complete `.hero-grid` at `0px` center delta for both routes at all four viewport samples. Navbar clearance, visual bounds, horizontal overflow, and JavaScript exceptions passed; the compact `320×740` layout now fits the enhanced intro.
- Final navbar/transition revision verified on 2026-11-07 against the static production build in Chrome 156. Both `/` and `/en/` passed: synchronized card/logo states, centered responsive navbar sizing (`1416→1080px` at `1440px`, `1000→889px` at `1024px`, safe full width at `820px` and below), smooth 50% wash handoff, automatic `760ms` About completion, 40% reverse, `0.55` viewport dwell before Services, pointer and keyboard anchors/focus, language toggle, reduced motion, `44×44px` targets, and no horizontal overflow. Four repository tests passed; build reported 0 errors, 0 warnings, and one existing Astro hint. No uncaught JavaScript exceptions or `console.error` were observed.
- Step-4 rerun used sequential browser suites against the final build: navbar/layout at `1440×900`, `1024×768`, `820×900`, `390×844`, and `320×740` for both languages; intro-only desktop/mobile; pointer, keyboard, language toggle, and reduced-motion interactions. All assertions passed.
- Permanent-navbar logo rework verified against static output in Chrome 156 on both routes at `1440×900`, `1024×768`, `820×900`, `560×800`, `390×844`, and `320×740`. Exactly one `logo_blue.png` stays in the navbar: blue over the transparent top state, white inside the Primary-blue scrolled dock. Hero is text-only. Top/scrolled/top states, responsive width, keyboard focus, reduced motion, About anchor regression, `44px` targets, and overflow passed with no exceptions or `console.error`. Repository tests: 4/4; build passed with 0 errors, 0 warnings, and one existing Astro hint.
- Top-state logo enlargement verified on the same 12 route/viewport combinations: width `102px`, desktop/mobile left padding `24/16px`, scrolled reset to `68px` width and `0px` padding, with no navbar or page overflow.
- HD/clipping follow-up verified the generated `306×204` source at device scale 2 on both routes at `1440×900`, `390×844`, and `320×740`. Top logo rendered fully at `102×68px`; scrolled logo stayed inside the 70px card at `68×45.3px`. No JavaScript exceptions or horizontal overflow occurred.
- 2026-12-07: Initial narrative rework built successfully with English default `/`, English compatibility `/en/`, Indonesian `/id/`, transformation chapters, and `#approach` stages. Browser review and final greybox validation remain pending.
- Hero highlight maps `brand-to-market` to the former Creative treatment. The longer phrase stays on one line; at `560px` and below its font size is `0.9em`. Headline width increases to `18ch` to keep box and surrounding text proportional.
- 2026-12-11 desktop refinement: removed Indonesian route/toggle/content and `/id/` sitemap entry; `/` and `/en/` stay English. Shared `section-shell` initially capped all sections and footer at `1080px`; desktop About sticker increased type/stroke by 50%, with extra title clearance and a viewport-safe corner offset. Build passed (0 errors, 0 warnings, 1 existing Astro hint). Playwright MCP checked two routes at 1024/1440/1600px for section alignment, sticker clearance, and no overflow; 320/390/820px in normal/reduced motion stayed within bounds.
- 2026-12-11 About transition restoration: removed the full-card-fit gate that suppressed the blue wash at 1440×900. The sticky stage now grows to fit the About card plus clearances, while wash travel remains based on viewport height and page scroll reveals content below the viewport. `npm run build && git diff --check` passed (0 errors, 0 warnings, 1 existing Astro hint). Playwright MCP checked `/` and `/en/` at 1440×900, 1024×768, 821×900, 820×900, and 1440×1200 in normal/reduced motion: moving/settled wash, anchors, reverse, resize, scroll access, no inner/horizontal overflow. The blue About fallback still covers tablet 820px; desktop priority and postponed mobile polish remain.
- 2026-12-11 About background follow-up: wrapped the About card in a full-width Primary-blue field with intro top clearance and bottom spacing. Hero remains Canvas-colored; intro-enabled mode keeps the field transparent and uses the existing wash. `npm run build && git diff --check` passed (0 errors, 0 warnings, 1 existing hint). Playwright MCP checked both routes at 1440×900, 1024×768, 820×900, 821×900, and 1440×1200 with normal/reduced motion; fallback blue, active overlay, scroll access, and no horizontal/inner scroll passed. Desktop remains the priority; mobile polish is postponed.
- 2026-12-11 About height follow-up: moved label clearance to `.about-content` top padding and removed its internal scroll and the intro card height cap. The Hero–About overlay now activates only when the full card fits between viewport clearances; otherwise normal document scroll keeps CTA and visual reachable. `npm run build && git diff --check` passed (0 errors, 0 warnings, 1 existing Astro hint). Playwright MCP checked both routes on desktop and narrow widths with normal/reduced motion; desktop refinement remains priority, mobile polish deferred.
- 2026-12-11 desktop grid follow-up: raised only the shared `section-shell` maximum to `1140px`; scrolled navbar remains capped at `1080px`. `npm run build && git diff --check` passed (0 errors, 0 warnings, 1 existing Astro hint). Playwright MCP checked `/` and `/en/` at 1024/1440/1600/820/390/320px with normal and reduced motion: Hero, About, remaining sections, and footer align at 992/1140/1140/788/358/288px; label stays inside viewport and clear of title/navbar (minimum gaps 9.36px/12.37px), with no horizontal overflow.

- 2026-12-11 desktop/tablet About follow-up: removed fixed `701px` intro gate while retaining the Hero-fit fallback; portrait tablet visual capped at `220px`, and fitting cards centered in the viewport. `npm run build && git diff --check` passed (0 errors, 0 warnings, 1 existing Astro hint). Playwright MCP checked `/` and `/en/` at 1200×700, 1024×650/480, 768×1024/900, 820×1180, and 1180×820: short desktop transition/reverse, fallback at 480px, centered portrait, unchanged landscape, reduced motion, scroll access, focus outline, and no horizontal overflow. Native `scrollIntoView` exposes the CTA on short windows; bare programmatic focus alone can leave it below the viewport.

- 2026-12-11 tablet portrait centering follow-up: widened portrait-only centering/visual rules from `600–820px` to `600–1024px`, covering 834px and 1024px iPads without changing their two-column layout. `npm run build` passed (0 errors, 0 warnings, 1 existing Astro hint). Playwright MCP measured both routes at 768×1024, 820×1180, 834×1194, and 1024×1366: card center offset within 0.23px; 1024×768 landscape retained desktop top at 148px and full-size visual. Short portrait kept top clearance and native page-scroll access; reduced motion remained normal flow; CTA focus outline, reverse, overflow and console errors checked. Physical tablets, Safari/Firefox, zoom and screen readers not checked.

- 2026-12-11 iPad Pro 13 portrait correction: the previous `1024px` portrait cap missed `1032×1376`; Playwright measured a card center offset of −200.38px before correction. Extended the matching JavaScript/CSS portrait range to `600–1100px`. `npm run build` passed (0 errors, 0 warnings, 1 existing Astro hint). Afterward Playwright MCP measured center offset +0.12px (horizontal 0px) on `/` and `/en/` at 1032×1376; screenshots of both routes show card centered. 1376×1032 landscape retained desktop-sized visual and positioning; reduced motion, short viewport, reverse, focus, overflow and console errors checked. No physical iPad, Safari/Firefox, screen reader or zoom check.

- 2026-12-12 wide-desktop About proportions: `src/styles/global.css` caps only the About card at `62rem` from `75rem` viewport width, rebalances heading and columns, and leaves tablet/mobile layouts and Hero–About JavaScript unchanged. `npm run build && git diff --check` passed (0 errors, 0 warnings, 1 existing Astro hint). Playwright MCP on `/` and `/en/` at 1024×768, 1440×900, 1600×900, 768×1024, 1032×1376, and 390×844 in normal/reduced motion found wide card bounds 992×696/705px versus prior 1140×733/754px, no horizontal or inner scroll, and sticker-to-heading gap at least 7px wide/19px narrow. CTA stayed within card, showed 3px focus outline and was onscreen at sampled desktop/mobile sizes. Desktop reverse restored Hero access. A settled 1440×900 screenshot was inspected. Other browsers, physical devices, screen readers, and native zoom were not checked.

- 2026-12-12 wide-desktop About height follow-up: kept temporary copy and the `62rem` card width; reduced only wide-desktop content top/bottom padding to `7.25rem`/`2.5rem`, heading to `clamp(2.9rem, 3.4vw, 3.15rem)`, and sticker to `clamp(3.3rem, 5.5vw, 4.75rem)`. All new sizing uses relative CSS units; no fixed height or internal scroll. `npm run build && git diff --check` passed (0 errors, 0 warnings, 1 existing Astro hint). Playwright MCP on `/` and `/en/` at 1440×900 and 1600×900 measured card heights 641.7/647.7 CSS px, down from 695.9/705.3, with at least 8.8 CSS px sticker-to-heading gap. Across 20 states (both routes, normal/reduced motion, plus 1024×768, 1032×1376, and 390×844), CTA stayed within card, no inner/horizontal overflow appeared, and smaller-size dimensions stayed unchanged. Navbar About click, forward/reverse, keyboard Tab focus with 3px CTA outline, and reduced-motion blue field passed. Screenshot inspected at 1600×900. Physical devices, other browsers, screen readers, and native zoom not checked.

## Known Verification Limits

- Build succeeds after Tailwind migration with no build errors or warnings; `git diff --check` passes.
- Tailwind migration covers primary layout, spacing, typography, colors, borders, radius, shadows, and responsive utilities in `HomePage.astro`. Custom CSS remains for JavaScript state, Motion, intro overlay, highlight geometry, image treatment, and content visibility.
- Physical devices, Safari/Firefox, screen-reader use, native browser zoom, and real email delivery have not been verified. See `_note/VERIFICATION.md`.

## Open Decisions

- Arsip rencana video Approach SUPALOVE sebelum integrasi WebM ada di `_note/APPROACH_VIDEO.md`. Empat adegan usulan: botol polos ilustratif + `?`, perakitan logo/branding dan kemasan, konsep website brand/penjualan, lalu kembali ke produk dengan ajakan kerja sama. Latar luar transparan ditargetkan, bukan syarat HTML video; copy/CTA tetap HTML. Pengguna memilih `src/assets/supalove.png` untuk produk jadi dan menyetujui `src/assets/plain bottle.png` sebagai contoh pembuka; kedua botol memang berbeda dan mewakili tahapan proses, bukan perubahan fisik satu botol atau kondisi awal historis SUPALOVE. Tujuan cerita: dari produk tanpa identitas hingga siap dikenal di pasar melalui branding dan digital marketing. Pengguna menegaskan SUPALOVE produknya dan menyetujui foto produk untuk video; jangan minta bukti kepemilikan lagi. Pengguna juga memberi `src/assets/sticker bottle.jpeg` sebagai referensi label/logo SUPALOVE; JPEG ini terpotong di kiri/kanan, bukan logo transparan atau artwork label lengkap. Prompt tunggal di `_note/APPROACH_VIDEO.md` telah dikoreksi agar objek dan mockup di tengah frame, target alpha luar bukan latar krem, grafis `sticker supalove bottle.png` membentuk komposisi logo, dan foto produk tampil di dalam konsep website. Pengguna mengizinkan isolasi bagian logo yang terlihat dari JPEG untuk animasi konsep, tanpa mengarang tepi yang hilang. Kemasan pendamping, website, dan visual konsep untuk bagian yang belum ada masih perlu diputuskan; asal gambar botol pembuka sebagai aset tersendiri belum dijelaskan. Model Blender yang ditolak tidak dipakai. Approach memakai WebM. Opsi rekonstruksi Three.js dengan beberapa GLB masih di backlog.
- Narrative refactor structure and English copy are implemented as an initial DOM rework; greybox visual review is pending.
- English is default at `/`; `/en/` remains for compatibility; Indonesian route and toggle are removed.
- Resolve current playful-retro direction versus handoff premium-stylized product direction.
- The standalone About Three.js logo is implemented at the user's explicit request. Evaluate any separate transformation-story Three.js scene only after greybox; do not add React Three Fiber without a concrete requirement.
- Final chapter ranges, scroll duration, hold periods, and mobile fallback remain provisional.
- Final production domain needs confirmation; current config uses `https://mawken.com`.
- Final contact method undecided: email, WhatsApp, booking link, or form.
- Logo variants and exact logo usage need confirmation.
- `src/assets/FontsFree-Net-ss1.ttf` is used as `Seventies` for the About sticker; font license and original internal family metadata still need confirmation.
- Final Mawken photos and project assets need confirmation; current Unsplash files are temporary.
- Provisional photographer credits in `_note/IMAGE_CREDITS.md` need browser confirmation before production.
- Selected work content still needs real projects or data.
- Parallax visual intensity and new editorial layout need approval after browser review.

## Skill Routing

- Revised descriptions for 13 discovered Pi skills on 2026-11-07. Descriptions now state primary use, activation context, strengths, and boundaries to reduce routing overlap without deleting capabilities.
- Updated skill files: `/Users/iam/.agents/skills/banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling`, `ui-ux-pro-max`; `/Users/iam/.pi/agent/skills/academic-paper`, `academic-paper-reviewer`, `academic-pipeline`, `evaluator-skripsi`, `graphify`, `research-ops`.
- `antislop*` skills were not discovered in configured skill directories and were not changed.
- Frontmatter validation passed for all 13 discovered `SKILL.md` files.
- Updated `/Users/iam/.pi/agent/extensions/plan-mode`: plan review messages no longer enqueue follow-up agent turns, preventing repeated plan drafts and stuck `working` state. Execution requests still require separate interactive readiness confirmation; punctuation such as `execute!` is recognized. Plan-mode utility tests passed 57 assertions and TypeScript reported no errors after this fix.

## Update Rules

- Update this file after meaningful design, architecture, SEO, or interaction changes.
- Update `backlog.md` when narrative, greybox, Three.js, fallback, accessibility, or verification work changes status.
- Keep entries factual and verified.
- Move finished backlog items into `Completed`.
- Record build result after non-trivial code changes.
