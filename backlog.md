# Mawken Website Refactor Backlog

Status: initial narrative structure and bilingual copy implemented; greybox and Three.js not started.

Source of truth: `/Users/iam/mawken-website-handoff.md`, with current repository behavior documented in `_note/PROJECT_MEMORY.md`.

## Goal

Refactor the single-page bilingual site into one continuous transformation story: an idea or product becomes a brand ready for market. Keep semantic HTML/CSS as the content layer. English is default at `/`, `/en/` remains as a compatibility route, and Indonesian is at `/id/`.

## Decisions recorded

- Keep single-page structure and existing navigation: `About — Services — Approach — Contact — ID/EN`.
- Do not add `Start a Project` navigation button.
- Use `Services`, not `Capabilities`.
- Prototype with vanilla Three.js only if the greybox proves the story and performance direction. React Three Fiber is not currently justified because the site has no React runtime.
- Keep Three.js limited to visual product objects. Keep copy, navigation, services, approach, digital mockups, and contact content in semantic HTML/CSS.
- Use one normalized progress value (`0–1`) as the shared source for scene, chapter, copy, and background state.
- Add reduced-motion, WebGL failure, and static-state fallbacks from the beginning.
- Treat timeline ranges, final art direction, final copy, model, and mobile fallback as provisional until greybox review.
- Keep the almond milk bottle as an illustrative transformation example, not Mawken's market specialization.

## Work queue

### 1. Narrative specification

- [x] Define initial semantic chapters: Hero / Promise, About / Gap, Transformation Story, Services, Approach, Market-ready Outcome, Contact.
- [x] Draft English and Indonesian copy for About, Services, Approach, and Contact; review and approval still pending.
- [ ] Map each chapter to business message, DOM state, visual state, progress range, hold duration, and navigation anchor.
- [ ] Decide whether the almond milk example is fictional, neutral, or presented as a mini case study.

### 2. Greybox structure

- [x] Refactor `src/components/HomePage.astro` into the transformation-story structure while retaining bilingual content.
- [ ] Add sticky story canvas placeholder and semantic chapter layers.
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
- [ ] Add reduced-motion static states that preserve the full story.
- [ ] Keep normal scrolling; do not hijack wheel, touch, or keyboard input.
- [ ] Verify contrast, focus, heading order, readable copy, and minimum `44px` interaction targets.

### 6. Production assets and optimization

- [ ] Produce premium stylized bottle model with stable node names and label morph target.
- [ ] Export and validate GLB, textures, morph targets, and animation clips.
- [ ] Optimize textures and geometry only after measuring real device behavior.
- [ ] Test iPhone Safari, mid-range Android, slow network, reduced motion, and both language routes.

### 7. Optional outputs

- [ ] Evaluate Remotion only as an offline companion for fallback and campaign outputs.
- [ ] Confirm Remotion licensing before commercial embedding or automated rendering.

## Current risks

- Current site direction is playful 1960s retro with editorial photography; handoff direction is premium product scrollytelling. Greybox review must resolve this visual-direction change.
- Final 3D quality and mobile performance are unknown until real assets and devices are tested.
- Existing contact method, final copy, product-example framing, and asset hosting remain undecided.

## Progress log

- 2026-12-07: Read and accepted handoff direction for discussion.
- 2026-12-07: Confirmed proposed structure and documented vanilla Three.js recommendation.
- 2026-12-07: Created backlog and aligned repository documentation.
- 2026-12-07: Implemented initial semantic rework, `Approach` stages, English default `/`, `/en/` compatibility, and Indonesian `/id/`. Greybox and final copy approval pending.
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
