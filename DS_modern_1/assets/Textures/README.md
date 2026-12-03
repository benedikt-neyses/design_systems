# Textures

- `paper-tile.png`: the warm paper grain, tiled at 124px behind every surface.
- `pixel-mask.svg`: the 20-frame pixel sprite the buttons walk through with `steps(19)` over 580ms to dissolve their fill in and out.
- `dash-horizontal`, `dash-vertical`, `dash-horizontal-ink`: the dashed construction rules (1 3 10 3 pattern), grey and ink.
- `tick-horizontal`, `tick-vertical`, `tick-active`: ruler ticks along frame edges; the active tick is Brand-alt orange.
- `corner-frame.svg`: the grid tile of corner marks that fills a hovered cell.
- `ic-dash.svg`: a 3px Granite dash.

`components/bundle.css` inlines the paper, pixel and corner-frame tiles as data URIs (`--m1-tex-paper`, `--m1-tex-pixel`, `--m1-tex-grid`), so the components work without these files on a path.
