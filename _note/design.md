# Design Specification

## Brand

- Company name: Mawken
- Business type: tech, digital, and creative agency
- Primary audience: potential clients
- Primary goal: build trust, explain capability fast, and drive future contact action

## Direction

- Current implemented visual style: playful 1960s retro
- Planned narrative direction: continuous transformation story from idea/product to market-ready brand
- Premium stylized product storytelling is a greybox direction, not yet approved production art direction
- Feel: friendly, distinctive, capable, creative, and professional
- Dial: ENERGY 3 / RHYTHM 3 / MOTION 2
- Avoid generic SaaS gradients, glassmorphism, dense corporate layouts, and childish cartoon treatment

## Page Structure

- Single-page bilingual website with anchored navigation; English is default at `/`, English compatibility route remains `/en/`, Indonesian is at `/id/`
- Navigation remains: `About — Services — Approach — Contact — ID/EN`
- Do not add a `Start a Project` navigation button; `Contact` remains the action entry point
- Narrative order: Hero / Promise, About / Gap, Transformation Story, Services, Approach, Market-ready Outcome, Contact, Footer
- Approach is a real `#approach` section with `Clarify`, `Build`, `Launch`, and `Evolve` stages, not the former `proof` section
- Transformation chapters: Unbranded Product, Strategy and Direction, Logo and Identity, Packaging, Marketing, Website and Sales Systems, Ready for Market
- The story should feel continuous while keeping existing navigation anchors usable
- Omit chapters that do not have useful, honest content
- Contact method is still undecided
- Chapter ranges, scroll duration, hold periods, product-example framing, and final copy remain provisional until greybox review

## Color Palette

| Role | Color | Usage |
| --- | --- | --- |
| Canvas | `#fbfcee` | Main page background |
| Ink | `#343b1b` | Primary text, borders, dark surfaces |
| Primary | `#3971b8` | Links, main CTA, active states |
| Butter | `#f6e6a5` | Highlight panels and decorative blocks |
| Sage | `#c8d69b` | Secondary sections and cards |

Rules:

- Use `#fbfcee` as dominant background.
- Use `#343b1b` for most text and outlines.
- Use `#3971b8` sparingly so primary actions remain clear.
- Use `#f6e6a5` and `#c8d69b` for section contrast, cards, and retro shapes.
- Do not rely on color alone for state or meaning.
- Final implementation must pass WCAG AA contrast for text and interactive controls.

## Typography

- Logo font: `Laries`
- Main content and UI font: `Poppins`
- Secondary/display font: `Comfortaa`
- About CTA font: `Pixe Space`
- Hero `Digital` highlight font: hosted `Pixelify Sans` until a licensed local pixel font is provided

Rules:

- Keep `Laries` for logo use only.
- Use `Poppins` for body copy, navigation, labels, buttons, and forms.
- Use `Comfortaa` for selected headings or playful supporting text.
- Use `Pixe Space` only for the About section CTA.
- Use `Pixelify Sans` only for the Hero `Digital` highlight.
- Do not use more font roles unless design quality clearly requires it.
- Verify exact internal font family names after font files are added.

## Layout

- Use responsive editorial composition instead of uniform centered cards.
- Desktop layout can use asymmetry, overlaps, and framed imagery.
- Mobile layout should collapse into a clear vertical flow.
- Keep maximum page content width around `1200px`.
- Keep long body copy around `60-70ch`.
- Use generous spacing and clear section boundaries.
- Decorative elements must never block reading or clicking.

## Visual Language

- Use 1960s-inspired geometry: circles, stars, arches, capsules, flowers, badges, and chunky dividers.
- Use offset shadows and solid outlines instead of soft modern shadows.
- Use warm paper-like surfaces and subtle print texture when performance stays good.
- Use playful stickers or rotated labels sparingly.
- Keep decoration tied to content hierarchy, not filler.

## Photography

Recommended hybrid treatment:

- Main company and project photos: warm vintage treatment with muted saturation and cream highlights.
- Hero and About visuals: cutout collage when usable transparent or isolated photos exist.
- Decorative supporting images: subtle halftone print treatment.
- Duotone treatment: reserve for background accents or dividers.
- Keep original full-color photos when showing creative work where color accuracy matters.
- Current editorial workspace photos are temporary Unsplash references, not Mawken's office, team, clients, or project work.
- Keep source IDs and credit notes in `_note/IMAGE_CREDITS.md`; reconfirm photographer metadata before production launch.

## Components

### Header

- Logo on left.
- Anchor navigation on desktop.
- Compact accessible menu on mobile.
- Contact CTA can be added after contact method is decided.
- Focus states must be visible.
- Navbar is fixed above the page and does not reserve layout space. The brand logo remains permanently at its left edge.
- At scroll position zero, the card surface, outline, internal dividers, offset shadow, and dock background are transparent; the logo remains blue directly over the canvas.
- After positive scroll, restore the white card, existing line color, offset shadow, and blue logo dock. The same stationary logo changes to a white treatment via CSS; it is never moved or duplicated.
- Desktop Figma frame reference is `1600px` wide.
- Desktop top-state navbar size is up to `1440px × 70px`; the scrolled state is centered at up to `1080px`, 75% of the desktop maximum.
- Between mobile and desktop, use a fluid width cap to avoid abruptly squeezing navigation. At `820px` and below, retain the available width instead of forcing 75%, preserving readable labels and `44px` targets.
- Desktop navbar border radius is `20px`.
- Use `src/assets/logo_blue.png` (`1537×1023`) as the source. Astro emits a `306×204` WebP so the enlarged logo remains sharp on high-density displays.
- In the transparent top state, the logo width is 150% of docked width: `102px`, with intrinsic height about `68px`. Its transparent link area is `127×70px` with `24px` left padding; at `820px` and below it is `119×70px` with `16px` left padding. Navbar overflow stays visible so the transparent state cannot clip the logo.
- In the scrolled state, the logo returns to `68px` wide with intrinsic height about `45.3px`; its dock is `100×70px` (`82px` wide at `820px` and below) with no left padding. Card overflow is hidden to preserve its radius. Dock background uses Primary `#3971b8` and radius `20px 0 0 20px`.

### Hero

- Direct value proposition for Mawken.
- Original Hero visual treatment remains: highlighted positioning phrase, star ornament, pixel ornaments, centered text, and existing motion.
- Positioning copy now identifies Mawken as a Brand to Market Studio.
- English headline: “A brand to market studio for ideas, products, and digital experiences.”
- Indonesian headline: “Studio brand to market untuk ide, produk, dan pengalaman digital.”
- Hero remains text-only. Keep the unbranded product in the transformation story after greybox validation, not as an unapproved Hero visual.
- Hero headline width is `18ch` for the longer positioning phrase. Font sizes remain desktop `clamp(2.25rem, 4.8vw, 4.65rem)` and mobile at or below `820px` `clamp(1.9875rem, 9vw, 3.6rem)`; the brand highlight uses `0.9em` at `560px` and below. Supporting text sizes unchanged.
- Hero highlights `brand to market` with Comfortaa and butter block styling because it is the primary positioning phrase. Its increased horizontal padding and `1` line-height separate the letterforms from its outline without changing the headline size. `Digital` keeps Pixelify Sans and primary block styling as a supporting capability; two outer pixel boxes orbit the highlight with smooth easing, while no inner bouncing box is rendered.
- Current Hero is text-only: centered headline, supporting copy, and actions. No production 3D visual is rendered yet.
- The single eager, high-priority brand image and accessible home link live permanently in the navbar.
- Short supporting copy.
- Primary CTA placeholder until contact method is finalized.

### Transformation Story

- Present one illustrative product moving from unbranded product to market-ready brand.
- Almond milk is an illustrative example, not Mawken's market specialization.
- Connect each visual transformation to a real Mawken service or outcome.
- Keep the product example neutral enough that Mawken does not appear to be an F&B-only studio.

### Services

- Present Mawken as a brand-to-market studio serving tech, digital, and creative needs.
- Explain services as connected parts of a market launch, not isolated agency departments.
- Service descriptions should focus on client outcomes, not internal process jargon.
- Use a varied editorial list instead of a uniform three-card grid.
- First service carries a supporting workspace image; later services use narrower, offset compositions.

### About

- Explain what Mawken believes, how it works, and why clients should trust it.
- About CTA may use `Pixe Space` for controlled visual emphasis.
- Desktop About includes a temporary editorial image; smaller layouts remove it when it competes with copy.

### Contact CTA

- Keep one clear primary action.
- Final action can be email, WhatsApp, booking link, or form after decision.
- Do not build a multi-field form unless lead qualification requires it.

## Interaction

- Planned story motion should be meaningful and explain how Mawken adds business and brand value.
- Motion should remain small, fast, and purposeful outside the main transformation sequence.
- Use one normalized progress value (`0–1`) to synchronize scene, chapter, copy, and background states.
- Use semantic HTML/CSS for text and interface layers; use Three.js only for the product scene and selected depth objects.
- Prototype with vanilla Three.js only after the greybox proves the story. React Three Fiber is not currently justified because project has no React runtime.
- Add static WebGL-failure and reduced-motion states from the start.
- Do not hijack normal wheel, touch, keyboard, or anchor scrolling.
- Prefer hover/focus changes using color, outline, offset shadow, and slight transform.
- Respect `prefers-reduced-motion`.
- Avoid scroll-jacking, mandatory carousels, and auto-playing distracting effects.
- Section components use once-per-visit entrance animation as they enter the viewport.
- Section parallax is subtle, transform-only, and applied only to visual media, never body text.
- Hero and About share a sticky two-phase overlay scene. Hero stays at full opacity without scroll-driven movement.
- During phase one, the Primary wash follows scroll until its top reaches 50% of the viewport. A short `140ms` transform interpolation softens discrete wheel/touch scroll updates without changing the anchor point.
- At 50%, phase two continues from the current half-screen position and completes the wash and About-card entrance over `760ms` with a continuous ease-out curve, even if scrolling stops.
- Returning to 40% viewport progress reverses the transition; the separate threshold prevents flicker, with a `1px` tolerance for fractional browser coordinates. The enhanced scene is `205svh`, leaving about `0.55` viewport of bottom dwell after About settles before the sticky scene releases into Services.
- About links and direct `#about` URLs move to the 50% trigger and complete the overlay. Direct fragment loading is synchronized after the browser finishes native anchor restoration; link activation also focuses the card. Covered Hero controls remain inert.
- Default layout is normal document flow, also used without JavaScript, for reduced motion, at viewport heights up to `700px`, or when Hero content cannot fit the viewport. This preserves content access rather than clipping tall layouts.
- Use `content-visibility: auto` for below-hero sections as native lazy rendering.

## Responsive Rules

- Mobile-first implementation.
- Mobile may use lower scene quality, fewer supporting objects, and a shorter or static transformation fallback after measurement.
- The story must remain understandable without WebGL and without motion.
- Touch targets at least `44px`.
- Headings must wrap cleanly on narrow screens.
- Images must not cause horizontal scrolling.
- Hide or simplify decorative elements on mobile if they compete with content.

## Accessibility

- Use semantic landmarks and ordered headings.
- Provide meaningful alt text for content images.
- Mark decorative graphics as ignored by assistive technology.
- Preserve visible keyboard focus.
- Ensure links and buttons have clear accessible names.
- Validate color contrast before launch.

## Assets To Confirm

- Final visual direction: current retro/editorial system versus premium stylized product storytelling.
- Logo files and variants.
- Font files, formats, licenses, internal family names, and weights.
- Photo dimensions, usage rights, and best crop choices.
