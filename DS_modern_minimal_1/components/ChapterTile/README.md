# ChapterTile

A numbered link tile for a chapter index, in rows of three with mixed radii. At rest it shows only the serif numeral; hover reveals colour, title and arrow.

- **Markup:** `a.mm-tile` > `.mm-tile__bg`, `.mm-tile__nb` (two-digit numeral), `.mm-tile__btm` > `.mm-tile__title > span` + `.mm-tile__arrow` (the arrow-down icon). The consumer provides the numeral and a two-line uppercase title.
- **Rest:** `tile` fill, `radius-12` default, padding 3.8vw (2.8vw on `--r12`). Rows are 16.4vw tall with 6px gaps. Radii in the source grid: 12 · 90 · 12 / 12 · 12 · 120 / 12 · 90 · 37.
- **Colour by column:** 1st `turquoise` (default), 2nd `--coral`, 3rd `--lilac`. Text stays `ink` on every fill.
- **Hover in:** fill fades in over `duration-200`; title rises from 100% in `duration-600` on `ease-tile-in`; arrow chip fades in over `duration-300` while the arrow drops from -140% in `duration-800` on `ease-tile-in` after `delay-arrow`.
- **Hover out:** title sinks in `duration-300` on `ease-tile-out` and vanishes instantly; arrow lifts in `duration-600` on `ease-arrow-out`; fill leaves in `duration-100`.
- **Phone:** two tiles then one full-width; titles always visible.
