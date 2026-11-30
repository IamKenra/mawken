# Project Memory

## Project

- Name: Mawken.
- Type: static Astro company profile site.
- Business: tech, digital, and creative agency.
- Goal: build trust, explain capability fast, drive future contact action.
- Primary audience: potential clients.

## Stack

- Astro static output.
- Plain Astro/CSS.
- Motion package installed for lightweight interaction.
- No styling framework.
- No React runtime.

## Commands

- `npm run dev` - start local Astro dev server.
- `npm run build` - run `astro check` and `astro build`.
- `npm run preview` - preview built site locally.
- `npx astro build` - direct static build check used during development.

## Source Files

- `design.md` - design spec and Figma-derived dimensions.
- `AGENTS.md` - repo guidance and verified commands.
- `src/layouts/BaseLayout.astro` - SEO layout and metadata.
- `src/components/HomePage.astro` - shared bilingual page component.
- `src/scripts/home.js` - Motion entrances, parallax, navbar border state, and threshold-triggered Hero–About overlay.
- `src/pages/index.astro` - Indonesian route.
- `src/pages/en/index.astro` - English route.
- `src/styles/global.css` - design system and responsive styling.
- `src/assets/logo_blue.png` - single permanent navbar logo; blue at the top and filtered white inside the scrolled blue dock.
- `src/assets/logo_white.png` - retained legacy logo variant; not rendered by the current homepage.
- `src/assets/editorial/` - three local Unsplash placeholder images used for layout exploration.
- `IMAGE_CREDITS.md` - source IDs, provisional credits, license link, and replacement warning for placeholder photography.
- `VERIFICATION.md` - step-4 build/browser checks, click-through evidence, scope limits, and existing findings.

## SEO Status

- `lang` set per route: `id` for `/`, `en` for `/en/`.
- Canonical URLs generated from `Astro.site`.
- Current site URL: `https://mawken.com`.
- Open Graph and Twitter Card metadata implemented.
- `og:locale` set per route.
- `hreflang` alternates include `id`, `en`, and `x-default`.
- JSON-LD `Organization` implemented.
- `public/robots.txt` exists.
- `public/sitemap.xml` includes `/` and `/en/`.
- Placeholder contact email: `hello@mawken.com`.
- Placeholder OG image: `public/og-image.svg`.

## Design Decisions

- Visual style: playful 1960s retro.
- Avoid generic SaaS gradients, glassmorphism, dense corporate layouts, childish cartoon treatment.
- Palette:
  - Canvas: `#fbfcee`.
  - Ink: `#343b1b`.
  - Primary: `#3971b8`.
  - Butter: `#f6e6a5`.
  - Sage: `#c8d69b`.
- The logo remains permanently at the navbar's left edge. At the top it is blue over the transparent navbar; after scrolling, the navbar becomes `#fff`, the dock becomes Primary blue, and CSS filters the logo white.
- Body background is flat Canvas `#fbfcee`; previous radial/grid texture removed.
- Design dials: ENERGY 3 / RHYTHM 3 / MOTION 2.
- Page composition now uses editorial asymmetry and varied section widths rather than a uniform card grid.
- Navbar is fixed over the page and reserves no layout height. One accessible logo link remains permanently at its left edge; there is no Hero logo, duplicate logo, or DOM reparenting.
- At scroll position zero, card background, outline, divider, shadow, and dock background are transparent; the logo remains blue while navigation and language controls stay visible.
- When `window.scrollY > 0`, the navbar restores its white card, `#bfc1b1` lines, offset shadow, and `100px × 70px` Primary-blue logo dock. The same stationary logo is filtered white only while scrolled.
- Navbar transitions width over `440ms`; surface, dock, and logo filter states use `260ms`. Top-state maximum width is `1440px`; desktop scrolled maximum is `1080px` (75%). A fluid intermediate cap preserves navigation fit, and widths at or below `820px` remain full available width.
- Navbar height: `70px`; radius: `20px`; it is a direct child of the layout slot, not wrapped in `<header>`.
- Logo source is `src/assets/logo_blue.png`, a `1537×1023` RGBA PNG. Astro emits a `306×204` WebP for the navbar rather than the former `68×43` raster, preventing blur when enlarged.
- Transparent top-state logo is 150% of docked width: `102px` with intrinsic height about `68px`. Its link area is `127×70px` with `24px` left padding on desktop, and `119×70px` with `16px` left padding at `820px` and below. Navbar overflow is visible in this state to prevent clipping.
- Scrolled logo returns to `68px` wide with intrinsic height about `45.3px`; the blue dock is `100×70px` on desktop and `82×70px` at `820px` and below, with no left padding. Scrolled navbar overflow is hidden to preserve the card radius.
- Visible `Mawken` text remains removed from navbar.

## Language Toggle

- Toggle links between `/` and `/en/`.
- Toggle is an anchor, so it works without JavaScript.
- Toggle has click animation before navigation when motion is allowed.
- Toggle background: `#f7ebaf`.
- Toggle knob: `#cddca5`.
- Toggle stroke removed.
- Toggle size: `74px × 40px`.
- Toggle knob: `34px × 34px`.
- Toggle slots have no visual gap.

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
    - Two-phase sticky Hero-to-About overlay: Hero remains fully opaque and stationary while the Primary wash follows scroll until it covers half the viewport.
    - Scroll-linked wash movement uses a `140ms` transform interpolation to smooth wheel/touch updates. At 50% viewport progress, the wash and About card continue from the half-screen handoff and complete automatically over `760ms` without more scrolling.
    - Returning to 40% reverses it; rounded thresholds plus a `1px` coordinate tolerance keep reverse stable on fractional viewport heights. The scene is `205svh`, giving About about `0.55` viewport of dwell before release into Services.
    - Section component entrance on first viewport entry.
   - Service card stagger on scroll.
   - Proof note stagger on scroll.
   - Subtle visual-only parallax via `data-visual-parallax`; body text no longer moves with scroll.
   - CTA press feedback.
- `prefers-reduced-motion` disables Motion behavior.
- Normal document flow is the default without JavaScript. Intro enhancement (`html.intro-ready`) only activates with motion allowed, viewport height above `700px`, and Hero content fitting the viewport. Resize and media changes re-evaluate the fallback.
- About anchors and direct `#about` URLs move to the 50% trigger and open the overlay. Direct fragment loading is re-synchronized after native browser anchor restoration whether the module initializes before or after `load`. About-link activation focuses the card; hidden About and covered Hero controls are made inert as appropriate.
- `html.motion-ready` hides animated targets before entrance; removed when reduced motion is active.
- Inline fallback removes `motion-ready` after 2.5 seconds if the Motion module fails before initialization completes, preventing permanently hidden content.
- CTA press feedback uses CSS `:active`; duplicate JavaScript pointer listeners were removed.
- Intro CSS transitions do not use permanent `will-change` hints.
- Below-hero sections use native CSS `content-visibility: auto` with `contain-intrinsic-size`.

## Hero Headline

- Both `/` and `/en/` use the English headline: “A creative partner for brands, products, and digital experiences.”
- Headline font size reduced by 25% on desktop and mobile, including inherited Creative/Digital highlight text. Desktop: `clamp(2.25rem, 4.8vw, 4.65rem)`; at or below `820px`: `clamp(1.9875rem, 9vw, 3.6rem)`. Supporting copy unchanged.
- `Creative` is highlighted with Comfortaa, animated butter fill, solid outline, offset shadow, and a small star ornament.
- `Digital` is highlighted with hosted Google Font `Pixelify Sans`, animated primary fill, cream text, pixel-like corner squares, and offset shadow.
- Hero uses a `100svh` grid with symmetric viewport-relative padding rather than large top padding. It is text-only: centered headline, supporting copy, and actions, with no brand logo or replacement visual.
- Hero eyebrow/tag removed from rendered hero.
- Previous `.arch-card`, `.sunburst`, `.badge`, and `MAKE WORK CLICK` copy were removed.
- Hosted font link and preconnects live in `src/layouts/BaseLayout.astro`.
- No local pixel font asset currently exists.

## Editorial Layout and Copy

- Indonesian and English copy revised around one clear proposition: strategy, design, and technology move together.
- Generic capability-proof placeholder replaced by three honest working principles.
- Services changed from a uniform three-card grid to varied editorial rows.
- Hero, About, and Services use three local Unsplash placeholder images with clear on-page or repository disclosure.
- Placeholder images do not represent Mawken's office, team, clients, or project work.
- Astro generates responsive WebP variants; hero image is eager and high priority, lower images are lazy.
- Unsplash page/API access was blocked during implementation; photographer credits in `IMAGE_CREDITS.md` remain provisional and require browser confirmation before production.

## Completed

- Created minimal Astro project.
- Added static bilingual routes.
- Added SEO metadata, JSON-LD, robots, sitemap, favicon, and OG image.
- Implemented current navbar design and language toggle.
- Added `src/assets/logo_white.png` as navbar logo.
- Installed Motion and added first interaction layer.
- Build succeeded with `npx astro build` after Motion integration.
- Added highlighted hero headline and hosted Pixelify Sans.
- Removed hero artwork and parallax after simplifying first section.
- Added subtle section parallax and once-per-visit component entrance animations.
- Reworked bilingual copy and page layout around editorial photography, varied service rows, and explicit working principles.
- `npm run build` succeeded after editorial layout and placeholder image integration.
- Local Astro dev server returned HTTP 200 for `/` and `/en/` after the redesign.
- `npm run build` succeeded (exit code 0) after the 25% Hero headline size reduction. Browser layout and interaction verification not run for this change.
- Navbar scroll border change verified with `node --test tests/navbar-border.test.mjs` (1 passing test) and `npm run build` (exit code 0).
- Headless Chrome verified navbar top/scroll/back-to-top border colors on `/` and `/en/` at widths `1440`, `820`, `390`, and `320px`: no navbar dimension changes or horizontal overflow; shadow unchanged; keyboard focus visible. Reduced-motion scroll state also verified; no uncaught JavaScript exceptions during these checks. This verification covered navbar border behavior, not a full interaction audit.

- Hero–About trigger revision verified with `node --test tests/*.test.mjs` (2 passing tests) and `npm run build` (exit code 0).
- Focused headless Chrome checks on `/` and `/en/` at `1440×900`, `820×900`, and `390×844`: transition completes after scrolling stops, Hero opacity/transform unchanged, reverse works, About link opens and focuses the card, no horizontal overflow. At `320×740`, tall Hero correctly uses document flow. Direct `/en/#about`, runtime reduced-motion change, and short viewport fallback also passed; no uncaught JavaScript exceptions. Additional full-page click-through verification recorded below and in `VERIFICATION.md`.

- Step 4 verification: `node --test tests/*.test.mjs` passed 2 tests; `npm run build` exited 0. Static preview tested with headless Chrome 156: 60/60 main checks passed across both routes and six desktop/mobile viewport sizes. Extra width samples, pointer click-through of all page links, Tab/Enter/Shift+Tab, direct About URL/history, reduced motion, resize, no-JavaScript fallback, restored-scroll navbar state, and half-size layout viewport also checked.
- Navbar/Hero/intro revision verified on static output in headless Chrome 156 for both routes at `1440×900`, `820×900`, `390×844`, and `320×740`. Card transparency/restoration, fixed overlay geometry, Hero image reveal, two-phase 50% transition, automatic completion, 40% reverse, anchors/focus, reduced motion, minimum `44×44px` navbar targets, and no horizontal overflow passed.
- Hero centering follow-up verified the complete `.hero-grid` at `0px` center delta for both routes at all four viewport samples. Navbar clearance, visual bounds, horizontal overflow, and JavaScript exceptions passed; the compact `320×740` layout now fits the enhanced intro.
- Final navbar/transition revision verified on 2026-11-07 against the static production build in Chrome 156. Both `/` and `/en/` passed: synchronized card/logo states, centered responsive navbar sizing (`1416→1080px` at `1440px`, `1000→889px` at `1024px`, safe full width at `820px` and below), smooth 50% wash handoff, automatic `760ms` About completion, 40% reverse, `0.55` viewport dwell before Services, pointer and keyboard anchors/focus, language toggle, reduced motion, `44×44px` targets, and no horizontal overflow. Four repository tests passed; build reported 0 errors, 0 warnings, and one existing Astro hint. No uncaught JavaScript exceptions or `console.error` were observed.
- Step-4 rerun used sequential browser suites against the final build: navbar/layout at `1440×900`, `1024×768`, `820×900`, `390×844`, and `320×740` for both languages; intro-only desktop/mobile; pointer, keyboard, language toggle, and reduced-motion interactions. All assertions passed.
- Permanent-navbar logo rework verified against static output in Chrome 156 on both routes at `1440×900`, `1024×768`, `820×900`, `560×800`, `390×844`, and `320×740`. Exactly one `logo_blue.png` stays in the navbar: blue over the transparent top state, white inside the Primary-blue scrolled dock. Hero is text-only. Top/scrolled/top states, responsive width, keyboard focus, reduced motion, About anchor regression, `44px` targets, and overflow passed with no exceptions or `console.error`. Repository tests: 4/4; build passed with 0 errors, 0 warnings, and one existing Astro hint.
- Top-state logo enlargement verified on the same 12 route/viewport combinations: width `102px`, desktop/mobile left padding `24/16px`, scrolled reset to `68px` width and `0px` padding, with no navbar or page overflow.
- HD/clipping follow-up verified the generated `306×204` source at device scale 2 on both routes at `1440×900`, `390×844`, and `320×740`. Top logo rendered fully at `102×68px`; scrolled logo stayed inside the 70px card at `68×45.3px`. No JavaScript exceptions or horizontal overflow occurred.

## Known Verification Limits

- Build succeeds with one existing Astro hint for the JSON-LD script in `BaseLayout.astro`; there are no build errors or warnings.
- Physical devices, Safari/Firefox, screen-reader use, native browser zoom, and real email delivery have not been verified. See `VERIFICATION.md`.

## Open Decisions

- Final production domain needs confirmation; current config uses `https://mawken.com`.
- Final contact method undecided: email, WhatsApp, booking link, or form.
- Logo variants and exact logo usage need confirmation.
- Font files, licenses, and internal family names need confirmation.
- Final Mawken photos and project assets need confirmation; current Unsplash files are temporary.
- Provisional photographer credits in `IMAGE_CREDITS.md` need browser confirmation before production.
- Selected work content still needs real projects or data.
- Parallax visual intensity and new editorial layout need approval after browser review.

## Update Rules

- Update this file after meaningful design, architecture, SEO, or interaction changes.
- Keep entries factual and verified.
- Move finished backlog items into `Completed`.
- Record build result after non-trivial code changes.
