# Motion

Every moving part, with the values read from the source's own code. Click a tile in the preview to replay it; the small plot is the real curve.

| Motion | Duration | Curve | Detail |
|---|---|---|---|
| Swipe reveal | `duration-800` | `ease-swipe` `cubic-bezier(.77,0,.18,1)` | A `currentColor` bar runs `translateY(101%)` → `-101%` through the line while the text's clip-path opens bottom-up. Second line `delay-swipe-line2` (250ms). In view, once, amount 0. |
| Fade up | `duration-250` (y) / `duration-300` (opacity) | `ease-reveal` `cubic-bezier(.3,.03,.3,.97)` / `ease-out` | From `reveal-rise` 60px and opacity 0, both `delay-reveal` (100ms) late. Trigger margin `0px 0px -50px 0px`, once. `data-reveal="fade-up"`. |
| Hover fill | `duration-240` clip, `duration-140` opacity | `ease-fill` `cubic-bezier(.55,.045,.37,.96)` / `ease` | `--fill-closed` → `--fill-open`; opacity waits `delay-fill-in` (120ms) only on the way out. Buttons, rows, pill (reversed), Join CTA. |
| Nav brackets | `duration-240` | `ease-fill` | `[ ` and ` ]` fade in on hover and on the active section. |
| Section colour | `duration-600` | `ease-fill` | Colour, background and borders follow `--active`; set by `[data-active-color]` crossing the viewport middle (`rootMargin -50% 0 -50% 0`). |
| Dot field ramp | 10 frames | steps | The canvas walks a 10-colour ramp from the old to the new accent, one step per frame. |
| Odometer | `duration-2000` | `ease-odometer` `cubic-bezier(.42,.08,.04,1)` | `delay-odometer` (300ms); ribbons of `d + 10 × min(index, 2)`. |
| Quote characters | `duration-300` | `ease-tween` `cubic-bezier(.25,.1,.35,1)` | Opacity 0.2 → 1, `stagger-char` 20ms. |
| Quote crossfade | `duration-400` | `ease-ui` | Incoming quote `delay-quote-in` (100ms) late. Index labels 0.3 → 1 in `duration-250`. |
| Quote timer | `duration-quote` (5000ms) | linear | 4px bar `scaleX` 0 → 1; paused off screen. |
| Suite card | `duration-260` fill, `duration-300` description | `ease-ui` / `ease-tween` | Description height and opacity. |
| Section label | spring | `spring-label` 1000 / 100 / 1 | y 0 → −50px over section progress 0.2 → 0.3 (progress = 1 − top / viewport height). |
| Eye lid | spring | `spring-eye-open` 500 / 25, `spring-eye-close` 550 / 46.9 | `translate(-40%, -40%)` on hover; the close spring is critically damped. |
| Rings | per frame | `lerp-rings` 0.15 | Factors .02 (frame), .32 .42 .52 .62 .72 .8 .9; pointer offset clamped to the frame radius. |
| Dot push | per frame | `lerp-speed` 0.2, `lerp-dots` 0.03 | See DotField. |
| Hero parallax | scroll | linear, clamped | `scrollY` 0 → 1000 maps to y 0 → −500px. |
| Header progress | scroll | none | `scaleX` = page scroll progress. |

Unused but defined in the source's motion module (kept as tokens for new work): `ease-snap-out` `(.2,.8,.3,.97)`, `ease-accel` `(.3,.03,1,1)`, `ease-glide` `(.2,.6,.5,.97)`, `ease-accel-hard` `(.15,.03,1,1)`, `ease-gentle` `(.2,.1,.4,.9)`.

Springs are integrated per frame in `bundle.js` (`Retro1.spring({stiffness, damping, mass})`), so they behave like the source's Framer Motion springs without the library.

`prefers-reduced-motion`: swipes and odometers jump to their end state, characters show at full opacity, springs snap, the dot field stops pushing.
