# SplitCTA

The closing call to action: a pill and a rectangle fused into one blue button, under a large email field.

- **Markup:** `a.mm-split` > `.mm-split__half--pill` (28vw, `radius-pill`) with `.mm-split__text` + `.mm-split__icon` (download icon in a `glass` chip, `radius-4`), and `.mm-split__half--rect` (32vw, `radius-14`, -2px overlap). Both 11vw tall, `blue`, label style `cta` (2.4vw, wght 560 / 600, uppercase, `white`).
- **Hover:** both halves grow to 36vw x 14vw in `duration-500` on `ease-cta` and turn `ink` in `duration-200`. The text slides from 19% to 0 while the icon slides in from -100% (`duration-600`, `ease-cta-icon`) and fades in after 160ms.
- **Leave:** sizes return on `ease-cta`; the icon exits on `ease-cta-text-out` and fades in `duration-50`; colour back in `duration-200`.
- **Tablet and phone:** halves share the row (flex 1), 14vw tall, label 3vw.
- Source quirk: the original's hover-out sets the pill to 26vw instead of its resting 28vw; this system keeps 28vw.
