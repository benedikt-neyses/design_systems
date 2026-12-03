# Illustrations

Line drawings in `currentColor` (1-1.5px strokes) with dashed construction lines in `border` (`0.93 2.8 9.35 2.8`). They rest in `border` grey and turn `primary` on hover while every stroke draws on.

| File | Use |
|---|---|
| `problem-manual.svg`, `-disjointed`, `-blind`, `-slow` | Problem cards. Stroke timings for the first three are the source's own; `slow` follows the same build order (inferred). |
| `floor-plan.svg` | Plan walls in `surface`; carries violation markers. |
| `why-network.svg` | The orange dashed network (16 lines with `.line-N` classes) for Network. |
| `assets/Icons/*` | 16-32px UI icons in `currentColor`; `x-mark`, `point`, `status-check` keep brand orange. |

Draw any SVG: `Modern1.draw(svg, { trigger: 'hover' | 'view' | 'loop' })`. Strokes get their real length as `--path-length` and animate `stroke-dashoffset` with `ease-draw`; dashes then fade in (0.35s) and flow one period (`-15.88`) per second. Add `data-dur` / `data-delay` (seconds) to any stroke to time it yourself.

The source's logo, wordmark and photography are not included.
