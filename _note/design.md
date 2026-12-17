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
- Current rendered order: Hero / Promise, About / Gap, Services, Approach, Contact, Footer (The Outcome removed 2026-12-12). The standalone “The transformation” section is removed; any future transformation story remains a greybox proposal, not a current section.
- Approach is a real `#approach` section with `Clarify`, `Build`, `Launch`, and `Evolve` stages, not the former `proof` section; product visualization now occupies only the former four-card list slot.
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

### Approach video (integrated)

- `src/assets/supalove_product_story.webm` is the supplied 960×960, 16 s VP9 alpha story, not a Remotion render in this repository. It illustrates a **separate** unlabeled bottle, a SUPALOVE identity-design concept and finished bottle, two conceptual website screens, and the product again. No companion packaging, question mark, CTA, published site, customer outcomes, or Mawken client attribution is implied. HTML labels the website segment `Website concept`. The last chapter invites discussion rather than claiming post-launch feedback. Asset inspection and actual cuts live in `_note/APPROACH_VIDEO.md`.
- The product sits directly on Canvas, without a yellow background, border, rounded corners or shadow. The enhanced slot uses 110% of the previous width and a 1.1 aspect ratio to retain sticky height. Both layers scale to 1.05× inside it, clipping only transparent margins. The square static poster scales to 1.35×. Native scroll seeks the paused WebM in either direction with stage-specific HTML copy. Use the poster until a frame is ready, never between seeks. Unavailable media, JS-off, reduced motion and narrow/short windows use the poster plus four readable stages. Keep `#approach`, Our Approach sticker, 1.2fr / 0.8fr desktop grid and About's separate Three.js visual. Chromium decode/seek and screenshot composition checked; Firefox/WebKit alpha and seek and physical devices remain unverified.

### Services

- Present Mawken as a brand-to-market studio serving tech, digital, and creative needs.
- Explain services as connected parts of a market launch, not isolated agency departments.
- Service descriptions should focus on client outcomes, not internal process jargon.
- Above `820px`, Services keeps its intro left (`0.8fr`) and six cards right (`1.2fr`). Approach keeps its section shell, padding, sticker and mirrored 1.2fr-left/0.8fr-right layout. Its former list slot holds the frameless product visual; H2 and paragraph in the existing right intro update with native scroll progress. On motion-enabled desktops at least `46rem` tall, the visual and right intro stick at `8.5rem`, with four 80svh intervals mapped to the video cuts; on smaller/shorter screens or reduced motion, all four readable stages and the transparent poster stay in normal flow. No Approach scroll interception, snap, or new CTA. The Approach-only Three.js scene and CSS bottle are removed; About's renderer is unchanged.
- The Services corridor photo is removed: it was generic and did not fit the card column.
- At `820px` and below, Services and Approach keep their previous stacked order (mobile redesign postponed). Services cards still lose the photo and the former width/radius zig-zag there.

### About

- Explain what Mawken believes, how it works, and why clients should trust it.
- About label is `About Us` on `/` and `/en/`, rotated across and slightly beyond the card's upper-left corner. Keep it visible outside the card; reserve space above the title and below the fixed navbar. About content never scrolls internally: if the card cannot fit the Hero–About intro, use normal page scroll.
- About label uses local `src/assets/FontsFree-Net-ss1.ttf` registered as `Seventies`; license and internal metadata remain unconfirmed. White fill, `paint-order: stroke fill`, and `-9deg` tilt keep retro lettering legible. Above `1020px`, type grows by 50% to `clamp(3.3rem, 6.45vw, 5.55rem)`, and the label moves further toward the upper-left with a safe offset at widths below `1200px`. Narrower widths retain `clamp(2.2rem, 4.3vw, 3.7rem)` type. Stroke is solid black `#000` at `0.1em` (about 7.6px at 1440 wide and 3.5px at 390) with no shadow.
- Sticker enters with a short fade, drop, rotation, and scale animation when About overlay settles. Reduced motion shows it statically; direct About anchors use `160px` scroll margin to clear the navbar.
- About uses two columns above `820px`: heading, existing two paragraphs, and CTA together at left; a frameless 1:1 visual slot at right. At `820px` and below they stack. On wide desktop (`75rem` and up), cap the About card alone at `62rem`, give copy a larger share of the two-column grid, scale the heading down slightly, and keep the empty visual proportional; other sections retain the shared `1140px` shell. Wide-desktop height is content-driven: smaller heading/sticker and `7.25rem` top plus `2.5rem` bottom padding reserve label clearance while reducing empty space. This keeps temporary copy and the CTA intact; do not force a fixed card height or internal scroll. New desktop sizing uses relative CSS units, not new pixel-based values. For portrait tablet `600–1100px`, including iPad Pro 13 at `1032×1376`, cap the visual at `220px` and center it in its column; retain at least `120px` top clearance for the fixed navbar/sticker. At all viewport widths, center the card itself within the viewport only when its centered top preserves the safe clearance; otherwise use the clearance and native page scroll for the rest. Never center or realign its heading, paragraphs, CTA, or visual. Widths above `820px` keep two content columns. Landscape keeps desktop content sizing. A full-width Primary-blue About field starts after the Canvas-colored Hero, reserves top clearance for the card, and continues through its bottom spacing in normal flow, including at `820px`. When intro is active, the field is transparent and the original blue wash remains the overlay. Content top padding reserves label clearance across both columns; the card grows with its contents instead of scrolling internally. Keep the card's existing Butter background, Ink border, rounded corners, and offset shadow. Remove the former workspace photo and caption from About. The frameless visual (no border, radius, or background; size and grid slot unchanged) shows `public/models/about-logo.glb` loaded lazily by Three.js: a spinning matte vinyl record with grooves, butter label, and a tonearm that drops in. The original Mawken logo from `logo_blue.png`, blue head plus cream MawKen lettering, uses smooth beveled curves with both letter counters open in the GLB and lies flat on the record label, spinning with it. On hover the logo lifts out, grows, and turns to a 3/4 angle that shows its thickness; on pointer leave it sinks back. Devices without hover pop the logo out when About is visible; reduced motion renders one still frame with the logo out. The static optimized logo image remains behind the canvas for loading and WebGL failure. The vinyl fills about 96% of the slot width (282 of 294 CSS px at 1440 wide); the tonearm sits in the top-right corner. While hovered, the popped logo turns and shifts toward the pointer with damping and returns to neutral on leave; touch and reduced motion do not track the pointer. Ornaments: 3D eighth notes in Primary, cream, Sage, and Butter float out of the spinning record, and four-point stars twinkle only while the logo is out. Copy uses a record-release theme built only from existing facts; the CTA uses the site button font on Primary blue and the heading carries a Sage offset shadow. The card has no bottom stripes or gradient.

#### About model editing

- `About` contains `Record/Vinyl`, `Tonearm` with fixed `Pivot` and rotating `Arm` (`Rod`, `Headshell`), `Logo` (`Body`, `Lettering`), `Note1`–`Note4` (each with head, stem and flag), and `Sparkle1`–`Sparkle3`. Keep names, local origins and hierarchy for animation.
- The file opens in the lifted reduced-motion pose. Groove color and clay normal maps are embedded. Camera, lights, shadow settings and motion live in `src/scripts/about-logo.js`, not animation clips. Edit the GLB directly; the image fallback is independent.

### Contact CTA

- Keep one clear primary action.
- Final action can be email, WhatsApp, booking link, or form after decision.
- Do not build a multi-field form unless lead qualification requires it.

## Interaction

- Planned story motion should be meaningful and explain how Mawken adds business and brand value.
- Motion should remain small, fast, and purposeful outside the main transformation sequence.
- Use one normalized progress value (`0–1`) to synchronize scene, chapter, copy, and background states.
- About to Services is a scroll-driven liquid cover (`html.cover-ready`). The intro scene is the stage height plus `190svh`: `35svh` reveals About (`REVEAL_SCROLL` in `home.js`), `55svh` holds it, then `.services-cover` (Services wrapped with a Sage back wave and Canvas front wave in `.liquid-edge`) is pulled up by `--intro-stage-height` (set on the root by `home.js`) and rises a full screen over the pinned About card, reaching the top as the stage unpins. The liquid moves only with scroll. About goes inert once the cover passes the card's layout bottom (offsets, not the transformed rect). The cover runs only when the whole card fits on screen; otherwise, under reduced motion, and without intro, `.about-drip` renders one static blue wavy edge.
- Services reveal (cover only): after the empty liquid cover rises, the Services title fades up (cover progress 0.7 to 0.95, in viewport heights), then each service card slides in from the right and fades in, one by one (card i from 1 + 0.08i to 1.25 + 0.08i; ease-out on a 6rem `translate`). `home.js` sets `--services-progress` on `.services-cover` from the scroll handler; `global.css` derives every value from it with `clamp()`, so there are no transitions and scrolling back reverses exactly. `.services` is `position: sticky; top: 0` with `content-visibility: visible`, and an `80svh` `::after` spacer on `.services-cover` gives a native hold. After the hold, `.services-intro` keeps its own sticky while cards 4–6 scroll up. `#services` links, deep links, hashchange, and history land at cover top + `0.65` viewport height (`SERVICES_REVEALED`), with the reveal complete and focus on `#services`. With reduced motion or the cover off, the static layout and the once-only Motion reveal remain.
- Section snap (intro only): `home.js` `snapAfterScroll` runs on `scrollend` (fallback: 150ms after the last `scroll`). It snaps only after scrolling has stopped, never during a gesture, because trackpads let only the first wheel event be cancelled and mid-gesture interception caused jitter. Zone A runs from the scene top to the About landing; zone B runs from where the wave above the cover (`.liquid-edge` top, floored) reaches the fold to the Services landing, so snapping back up shows none of Services. Going down, stopping past 20% of a zone glides to its end, otherwise back to its start. Going up, below 80% goes to the start, otherwise to the end. Direction comes from the last `scroll` delta. Holds, Approach, and Contact never snap. With reduced motion or the intro off, nothing snaps. This post-gesture snap is the only exception to the no-auto-scroll rule. Trade-offs: the snap waits for trackpad momentum to end, and a very hard flick that stops outside a zone still passes About. The glide is a rAF easeInOutSine (`glideTo`) lasting `300ms + 0.5ms/px` with no cap, so taller viewports with longer zones are not rushed. Native smooth `scrollTo` peaks near 4x its average speed (97px/frame on About to Services at 1440); easeInOutSine peaks near 1.6x. Each frame sets `scrollTo({behavior:'instant'})`. When `scrollY` drifts more than 2px from the value the glide last set, the visitor has scrolled, so the glide stops. `scrollend` is ignored while a glide runs.
- Scrolling is fully native: no wheel/touch listeners, `preventDefault`, auto-scroll, or snap. Forced section stops were built and removed (2026-12-12). Trackpads and Magic Mouse let only the first wheel event of a gesture be cancelled, so `preventDefault` failed on the rest and the clamping `scrollTo` fought the momentum: 25px jitter at each stop, and sudden braking from the smooth `scrollTo` curve. Native scroll-snap was also rejected: proximity pulled a 100–150px wheel back more than 230px, and fast flicks still skipped About. Only taking over scroll can stop a hard flick, which is the same failure. The long About hold is the trade-off. With the intro active, the vinyl WebGL scene mounts on idle after load, because its ~0.5s first mount dropped frames mid-reveal.
- A blue ribbon (`.contact-ribbon`, `aria-hidden`) tilted -2deg covers the straight Canvas-to-Butter seam at the top of Contact. Contact has no wave; the ribbon band hides the seam at both ends at every width. It shows `#Contact Us Miaww ♪` repeated 8 times in white Pixelify Sans 700, the same font as the Hero "digital" highlight. It runs as a continuous CSS marquee (`liquid-drift`, 40s linear infinite, about 47px/s at 1440). Shifting by -50% equals exactly 4 repeats, so the loop has no jump. Owner decision (2026-12-12): no pause control. This accepts a WCAG 2.2.2 (Level A) gap; reduced motion is the only way it stops.
- Services and Approach headings reuse the About title system: a `.section-sticker` (`Our Services` / `Our Approach`) in Seventies, white fill, `0.1em` black stroke, rotated -9deg above-left of the heading with a slight overlap, plus a `.section-title` h2 with the same Sage `0.05em` shadow and font-size as the About h2. The stickers stick on when revealed and stay static under reduced motion. `font-variant-ligatures: none` keeps the font's ligatures from dropping letters. The bundled Seventies file has no uppercase O or S, so those two letters use the fallback font; the user accepted this (option B) until a complete font file is supplied.
- Contact and footer form one joined block. Contact is a full-width Butter section whose wavy edge (`.liquid-edge`, drifting SVG, static under reduced motion) rises out of Canvas; it uses the Services sticker system (`Start here` sticker, Sage-shadow h2), a two-column grid above `820px`, the Primary mailto CTA, and the placeholder note. The footer is Primary blue with its own wavy edge rising out of Butter, three columns (Information with the footer line, Helpful Links with the four section links, Contact with the placeholder `hello@mawken.com`), a copyright and Back to top line, and a large white Seventies `mawken` wordmark with no stroke, cropped at the footer bottom by its own wrapper (`height: 0.62em; overflow: hidden`). Footer links have white focus outlines and `2.75rem` tap height; the columns stack at `820px` and below. The Market-ready Outcome section was removed.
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
- The Hero-to-About reveal is tied to scroll position, with no CSS transition or timed animation, so it follows the visitor's speed in both directions. Over the first `35svh`, the Primary wash rises linearly over 60% of the distance. The About card starts at 15%, enters from just below the fold, and eases (quadratic ease-out) into place at 100%. A time-based `760ms` entrance and a `140ms`-lagging wash used to run here, and they ignored scroll speed. Hero goes inert as soon as the card enters, and the card is usable once fully revealed. The About sticker plays once, on the first full reveal. Position the settled About card at the greater of its viewport-center offset or its existing safe top clearance (`120px` on portrait tablets, otherwise the desktop/mobile clearance). This centers the card where safe without changing its internal grid or alignment. The enhanced scene is at least `205svh`; when About exceeds the viewport, size the sticky stage for the whole card plus top/bottom clearance and extend the scene so page scroll reveals lower content before Services. Move the wash by viewport-height distance rather than stage-height percentage, preserving the half-screen handoff.
- About links and direct `#about` URLs move to the end of the reveal and complete the overlay. Direct fragment loading is synchronized after the browser finishes native anchor restoration; link activation also focuses the card. Covered Hero controls remain inert.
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
