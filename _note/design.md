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

- Single-page English website with anchored navigation; `/` is default and `/en/` remains an English compatibility route. Indonesian mode and `/id/` are removed.
- Navigation: `About — Services — Approach — Contact`; no language toggle.
- Do not add a `Start a Project` navigation button; `Contact` remains the action entry point
- Current rendered order: Hero / Promise, About / Gap, Services, Approach, Market-ready Outcome, Contact, Footer. The standalone “The transformation” section is removed; any future transformation story remains a greybox proposal, not a current section.
- Approach is a real `#approach` section with `Clarify`, `Build`, `Launch`, and `Evolve` stages, not the former `proof` section
- Proposed transformation chapters (not rendered): Unbranded Product, Strategy and Direction, Logo and Identity, Packaging, Marketing, Website and Sales Systems, Ready for Market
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
- Hero `Digital` highlight font: hosted `Pixelify Sans` until a licensed local pixel font is provided

Rules:

- Keep `Laries` for logo use only.
- Use `Poppins` for body copy, navigation, labels, buttons, and forms.
- Use `Comfortaa` for selected headings or playful supporting text.
- About CTA uses the same button font as Hero CTA (`--font-sans`, weight 800); `Pixe Space` is not used.
- `Poppins` and `Comfortaa` are declared in `--font-sans`/`--font-display` but no font file or stylesheet loads them; browsers currently render system fallbacks. Loading them would change the whole site and needs a separate decision.
- Use `Pixelify Sans` only for the Hero `Digital` highlight.
- Do not use more font roles unless design quality clearly requires it.
- Verify exact internal font family names after font files are added.

## Layout

- Use responsive editorial composition instead of uniform centered cards.
- Desktop layout can use asymmetry, overlaps, and framed imagery.
- Desktop view is the current development priority. Mobile visual refinement is postponed; preserve content access, one-column flow, and no horizontal overflow until a dedicated mobile pass.
- Use a `1140px` maximum `section-shell` width for Hero, About, all content sections, and footer: `60px` wider than the scrolled desktop navbar's `1080px` cap, but `60px` narrower than the former `1200px` grid. Keep responsive side gutters and the navbar's independent top/scrolled widths; mobile layout stays unchanged.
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
- About label is `About Us` on `/` and `/en/`, rotated across and slightly beyond the card's upper-left corner. Keep it visible outside the card; reserve space above the title and below the fixed navbar. About content never scrolls internally: if the card cannot fit the Hero–About intro, use normal page scroll.
- About label uses local `src/assets/FontsFree-Net-ss1.ttf` registered as `Seventies`; license and internal metadata remain unconfirmed. White fill, `paint-order: stroke fill`, and `-9deg` tilt keep retro lettering legible. Above `1020px`, type grows by 50% to `clamp(3.3rem, 6.45vw, 5.55rem)`, and the label moves further toward the upper-left with a safe offset at widths below `1200px`. Narrower widths retain `clamp(2.2rem, 4.3vw, 3.7rem)` type. Stroke is solid black `#000` at `0.1em` (about 7.6px at 1440 wide and 3.5px at 390) with no shadow.
- Sticker enters with a short fade, drop, rotation, and scale animation when About overlay settles. Reduced motion shows it statically; direct About anchors use `160px` scroll margin to clear the navbar.
- About uses two columns above `820px`: heading, existing two paragraphs, and CTA together at left; a frameless 1:1 visual slot at right. At `820px` and below they stack. On wide desktop (`75rem` and up), cap the About card alone at `62rem`, give copy a larger share of the two-column grid, scale the heading down slightly, and keep the empty visual proportional; other sections retain the shared `1140px` shell. Wide-desktop height is content-driven: smaller heading/sticker and `7.25rem` top plus `2.5rem` bottom padding reserve label clearance while reducing empty space. This keeps temporary copy and the CTA intact; do not force a fixed card height or internal scroll. New desktop sizing uses relative CSS units, not new pixel-based values. For portrait tablet `600–1100px`, including iPad Pro 13 at `1032×1376`, cap the visual at `220px` and center it in its column; retain at least `120px` top clearance for the fixed navbar/sticker. At all viewport widths, center the card itself within the viewport only when its centered top preserves the safe clearance; otherwise use the clearance and native page scroll for the rest. Never center or realign its heading, paragraphs, CTA, or visual. Widths above `820px` keep two content columns. Landscape keeps desktop content sizing. A full-width Primary-blue About field starts after the Canvas-colored Hero, reserves top clearance for the card, and continues through its bottom spacing in normal flow, including at `820px`. When intro is active, the field is transparent and the original blue wash remains the overlay. Content top padding reserves label clearance across both columns; the card grows with its contents instead of scrolling internally. Keep the card's existing Butter background, Ink border, rounded corners, and offset shadow. Remove the former workspace photo and caption from About. The frameless visual (no border, radius, or background; size and grid slot unchanged) shows a lazy-loaded Three.js scene: a spinning matte vinyl record with grooves, butter label, and a tonearm that drops in. The original Mawken logo from `logo_blue.png`, blue head plus white MawKen lettering, is extruded from traced PNG contours (bevel, letter counters kept, shape unchanged) and lies flat on the record label, spinning with it. On hover the logo lifts out, grows, and turns to a 3/4 angle that shows its thickness; on pointer leave it sinks back. Devices without hover pop the logo out when About is visible; reduced motion renders one still frame with the logo out. The static optimized logo image remains behind the canvas for loading and WebGL failure. The vinyl fills about 96% of the slot width (282 of 294 CSS px at 1440 wide); the tonearm sits in the top-right corner. While hovered, the popped logo turns and shifts toward the pointer with damping and returns to neutral on leave; touch and reduced motion do not track the pointer. Ornaments: 3D eighth notes in Primary, cream, Sage, and Butter float out of the spinning record, and four-point stars twinkle only while the logo is out. Copy uses a record-release theme built only from existing facts; the CTA uses the site button font on Primary blue and the heading carries a Sage offset shadow. The card has no bottom stripes or gradient.

### Contact CTA

- Keep one clear primary action.
- Final action can be email, WhatsApp, booking link, or form after decision.
- Do not build a multi-field form unless lead qualification requires it.

## Interaction

- Planned story motion should be meaningful and explain how Mawken adds business and brand value.
- Motion should remain small, fast, and purposeful outside the main transformation sequence.
- Use one normalized progress value (`0–1`) to synchronize scene, chapter, copy, and background states.
- Use semantic HTML/CSS for text and interface layers; use Three.js only for the product scene and selected depth objects.
- The isolated About logo uses vanilla Three.js as explicitly requested; it does not constitute the separate proposed transformation-story 3D scene. React Three Fiber is not justified because the project has no React runtime. Load About Three.js dynamically near the viewport; limit DPR and stop rendering offscreen or in hidden tabs.
- Add static WebGL-failure and reduced-motion states from the start.
- Do not hijack normal wheel, touch, keyboard, or anchor scrolling.
- Prefer hover/focus changes using color, outline, offset shadow, and slight transform.
- Respect `prefers-reduced-motion`.
- Avoid scroll-jacking, mandatory carousels, and auto-playing distracting effects.
- Section components use once-per-visit entrance animation as they enter the viewport.
- Section parallax is subtle, transform-only, and applied only to visual media, never body text.
- Hero and About share a sticky two-phase overlay scene. Hero stays at full opacity without scroll-driven movement.
- During phase one, the Primary wash follows scroll until its top reaches 50% of the viewport. A short `140ms` transform interpolation softens discrete wheel/touch scroll updates without changing the anchor point.
- At 25% scroll progress, phase two continues from the current half-screen position and completes the wash and About-card entrance over `760ms` with a continuous ease-out curve, even if scrolling stops.
- Returning to 20% viewport progress reverses the transition; the separate threshold prevents flicker, with a `1px` tolerance for fractional browser coordinates. Position the settled About card at the greater of its viewport-center offset or its existing safe top clearance (`120px` on portrait tablets, otherwise the desktop/mobile clearance). This centers the card where safe without changing its internal grid or alignment. The enhanced scene is at least `205svh`; when About exceeds the viewport, size the sticky stage for the whole card plus top/bottom clearance and extend the scene so page scroll reveals lower content before Services. Move the wash by viewport-height distance rather than stage-height percentage, preserving the half-screen handoff.
- About links and direct `#about` URLs move to the 25% trigger and complete the overlay. Direct fragment loading is synchronized after the browser finishes native anchor restoration; link activation also focuses the card. Covered Hero controls remain inert.
- Default layout is normal document flow, also used without JavaScript, for reduced motion, or when Hero content cannot fit the viewport (including its `64px` top/bottom padding at heights up to `700px`). No fixed viewport-height cutoff disables the transition on a non-maximized desktop window. A tall About card does not disable intro: the stage grows to contain it and native page scroll exposes its lower content without internal scrolling. In normal flow the Primary-blue About field persists through the `820px` tablet breakpoint.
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
