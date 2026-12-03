# DotField

The ground of the whole page: a canvas of 1px dots every 20px, fixed behind the content. The pointer pushes dots out of a circle whose radius is its own speed, so a slow pointer barely disturbs the grid and a fast flick tears a hole; the dots drift home afterwards. When the section colour changes, the dots step through a 10-colour ramp, one step per frame.

```html
<canvas class="r1-field" aria-hidden="true"></canvas>   <!-- sm and up -->
<div class="r1-field-fallback r1-dots"></div>             <!-- phones: static CSS dots -->
<main class="r1-layer">…ink blocks…</main><div class="r1-gap"></div>   <!-- gaps let the field show -->
<section data-active-color="#9b99ff">…</section>
```

| Part | Value |
|---|---|
| Grid | `dot-pitch` 20px, `dot-radius` 1px, colour `--active` |
| Push radius | the pointer speed: per-move distance capped at `dot-push-speed-max` 50, smoothed with `lerp-speed` 0.2; `dot-push-base` 20 before the first move |
| Push | a dot inside the radius sits at radius + (1 − d / radius) × `dot-push-strength` 50 from the pointer |
| Return | each frame a dot moves `lerp-dots` 0.03 of the way home |
| Recolour | `setActive(colour)` walks the ramp between the old and new accent over `colour-steps` 10 frames (`--ramp-*` tokens) |
| Section switch | an IntersectionObserver with `rootMargin: -50% 0 -50% 0` on every `[data-active-color]`; everything else recolours over `duration-600` `ease-fill` |
| Phones | below 640px no canvas: a CSS `radial-gradient` grid at 16px |

`Retro1.field(canvas, { box })` returns `{ stop(), color(c) }`; with `data-contained` the canvas fills its parent instead of the window (as here).
