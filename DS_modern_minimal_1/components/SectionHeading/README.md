# SectionHeading

The section opener: one huge condensed word pair with a centred mono line under it.

- **Type:** `display-xl` (9vw / 7.2vw, wght 650, -0.04em, `ink`), not uppercased by CSS, so type it in capitals. Sub-line `sub` (Space Mono 0.8vw, `sub-ink`, uppercase, centred). Row gap 4vw.
- **Spacing:** 14vw above, 8vw below, then the content (usually a ChapterTile grid).
- **Motion (scroll-linked):** `scrub(el, presets.displayHeading)`: from 8% progress the heading is at 0.4 opacity, at 9% blurred 14px, sharp and opaque at 24%, while it drifts from +50% to -30% y across the whole pass. The sub-line uses `presets.displaySub` (fades in 16 to 24%, drifts to -150%).
- One per major section; never two in the same viewport.
