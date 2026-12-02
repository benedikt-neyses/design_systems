# MorphCell

A filled data cell on blue that shows a mono caption at rest and its figure on hover; pill-shaped cells morph to rectangles.

- **Markup:** `.mm-morph` > `.mm-morph__default` (Space Mono `label-s`, white, centred, 60px side padding) + `.mm-morph__hover` (the figure or chart). Add `--pill` (`radius-120`) or `--pill-xl` (`radius-150`) to morph; plain cells stay at `radius-12`.
- **Fill:** `fill-on-blue`. Rows are 21vw tall with 6px gaps; the narrow third cell is fixed at 31.7vw.
- **Motion:** radius morphs to `radius-12` in 400ms on `ease-morph`. Caption fades out in `duration-100`, figure fades in over `duration-200`; on leave, figure out in 150ms, caption back in 200ms. Touch: tap to show, tap again to hide.
