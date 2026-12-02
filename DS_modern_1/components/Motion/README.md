# Motion

The reference for every moving part. Click a tile or a curve to replay it.

| Motion | Duration | Curve | Detail |
|---|---|---|---|
| Word reveal | `duration-800` | `ease-power2-out` | Words in line masks from `translateY(100%)` + opacity 0, `stagger-word` (20ms). Blocks in one timeline are `offset-group` (100ms) apart. |
| Fade up | `duration-1000` | `ease-power3-out` | From opacity 0 and `rise-fade` (32px). |
| Image reveal | `duration-1600` | `ease-expo-out` | From scale `image-scale-from` (1.3) and opacity 0, after `offset-group`. Images are `saturate(0)`. |
| Hairline draw | `duration-1200` | linear | `scaleX`/`scaleY` 0 to 1 from the top-left. |
| Dashed rule | `duration-1200` | `ease-power1-out` | Grows in width; the 16px dash tile never stretches. |
| Frame / rulers | `duration-1000` | `ease-power3-out` | Opacity only. |
| Pixel fill | `duration-580` | `steps(19, end)` | 20-frame sprite, see ButtonFill. |
| Scrubbed statement | scroll | power1.out per char | Chars `border` to `primary`, 0.5s each, `stagger-char-scrub` (30ms), from `center bottom+=10%` to `center top+=40%`. |
| Page transition | 2 x `duration-800` | `power1-in`, then `power1-out` | See PageTransition. |
| UI hovers | `duration-400`/`500` | `ease-ui` / `ease-css` | Fills slide in at 0.5s `ease-ui`; dropdowns, accordions and header at 0.4s `ease`. |
| Loops | `duration-why-cycle` (5s) | `ease-open` / `ease-draw` / `ease-close` | See Network. |
| Marquee | `duration-marquee` (30s) | linear | Infinite. |

Scroll triggers: sections start at `clamp(top bottom+=50%)`, text at `top+=45% bottom` (also 40/55/65%), all `once`. Smooth scroll is Lenis 1.1.5 at defaults (`scroll-lerp` 0.1).

`prefers-reduced-motion`: reveals jump to their end state, loops stop, the scrub paints fully.
