# Footer

A dark bento sheet that rises over the end of the page with credits set as role/name columns.

- **Shell:** `.mm-footer`, `ink` ground, top corners `radius-12` (`radius-9` tablet), padding `space-page`, 6px gaps, `z-sheet`. It parallaxes 0 to 30% y as it scrolls in (`presets.footerParallax`).
- **Cells:** outlines use `glass` (white 10%) on ink; the content cell is 70vw x 35vw, `radius-9`, padding 3vw. Pair it with an empty `radius-40` cell for the bento rhythm.
- **Credits:** role titles in Space Mono 0.6vw / 1.2vw, uppercase, `white-40`; names in Instrument Serif `credit` (1.3vw / 1.8vw). Thanks copy in `caption`.
- **Bottom bar:** 4.5vw tall, five cells: mono buttons, a sans `About`, empty cells with `radius-90` / `radius-9`. Hover fill `hover-on-blue`; links underline over 400ms on `ease-link`.
