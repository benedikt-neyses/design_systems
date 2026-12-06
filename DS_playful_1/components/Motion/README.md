# Motion

How things move: fast-out springy hovers, wipes for things that cover the page, a gentle rise for things that scroll in.

| Moment | Tokens | Runtime |
|---|---|---|
| Hover colour, tile arrow, label fill | 700ms `ease-expo-out` | CSS |
| CTA colour wave | 0.3s per point, ≤0.2s random delay, +0.2s per layer, `ease-in-out-cubic` | `Playful1.fill(el)` |
| Scroll reveal | y 40 → 0 and fade, 1.6s `ease-expo-out`, `data-delay` | `Playful1.reveal()` |
| Words light up | opacity .2 → 1 per word, scrubbed | `Playful1.words(el)` |
| Mobile menu wipe | clip-path 1s `ease-in-out-cubic`, items 0.4s, 70ms apart | `Playful1.menu(bar)` |
| Drawer | 0.8s in, 1s out, `ease-in-out-cubic` | `Playful1.drawer(el)` |
| Dropdown | clip + height 1s open, 0.7s close, `ease-expo-out` | `Playful1.select(el)` |
| Marquee | 100px/s, linear, seamless | `Playful1.marquee(el)` |
| Falling arrows | 1s `ease-expo-out` in, 1s `ease-expo-in` out, 0.1s stagger, loop | `Playful1.arrows(svg)` |
| Page change | blocks rise 200px 0.5s `ease-back-out`, 0.1s apart, then fade 0.5s `ease-in-cubic` | `Playful1.skeleton(el)` |

- `Playful1.auto()` binds everything marked up. All of it respects `prefers-reduced-motion` (states jump, loops stop).
- Motion is playful but never slow to respond: hovers start instantly and settle; only covering moves (wipe, drawer) use in-out curves.
