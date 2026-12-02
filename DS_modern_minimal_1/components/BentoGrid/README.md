# BentoGrid

The structural pattern of the whole system: outlined cells with deliberately mismatched radii, packed with a 6px gutter.

- **Gutter:** always `space-gap` (6px) between cells, rows and stacked sections; 4px on phones in the intro. Page margins are `space-page` / `space-page-md` / `space-page-sm`.
- **Cells:** `.mm-cell`, 1px `stroke-on-blue` on blue or `.mm-cell--light` (`glass-dark`) on paper. No fill, no shadow.
- **Radius mix:** never give neighbours the same radius. The source hero uses `radius-23`, `radius-12`, `radius-90`, `radius-100`, `radius-21`, `radius-20`, `radius-80`, `radius-27`. A row of three usually goes square-ish, pill, square-ish.
- **Section-title cell:** `.mm-cell--title`, 7vw tall, `radius-9` or `radius-14`, Space Mono `label` (13px, 0.03em).
- **Sheet:** `.mm-sheet` is a `blue` section with only its bottom corners rounded (`radius-16`, or `radius-12` with `--12`). Sheets stack over the next section with `z-sheet` / `z-section`, so the paper reads as a page sliding out underneath.
- **Motion:** `bentoIntro(el)` scales the hero bento from 0.85 to 1 in `duration-1600` on `ease-bento` after 400ms. `bentoMouse(el)` lets cell widths and heights follow the pointer: left column 36vw to 60vw on x, rows 13vh to 40vh on y.
