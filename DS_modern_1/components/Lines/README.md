# Lines

The page is a sheet of paper divided by 1px hairlines into cells. Lines are absolutely positioned elements (`.m1-line`), not borders, so neighbouring cells share one line and lines can draw themselves in.

| Class | What |
|---|---|
| `.m1-line.m1-line--h` / `--v` + `--top` `--bot` `--left` `--right` | Hairline, `max(1px, .1rem)`, colour `border`. Add `--ink` for a dark rule. |
| `.m1-line--dash` | Dashed rule from a 16px SVG tile, `stroke-dasharray: 1 3 10 3` (long dash, gap, dot, gap). |
| `.m1-plus--tl/tr/bl/br` | 12px corner plus marks inset 8px, colour `surface`. |
| `.m1-ruler--top/bot/left/right` | `tick` ruler marks every 9px along the inside of a frame. |
| `.m1-gridfill` | The corner-frame tile (64px) that fades into hovered cards. |
| `.m1-paper` / `.m1-root` | Paper-grain tile (124px) over `paper`. |

- Radius is always 0. Only the cursor dot and status dots are round.
- Lines draw with `data-reveal="line"` (1.2s linear; dashed 1.2s power1.out). Rulers fade with `data-reveal="frame"`.
