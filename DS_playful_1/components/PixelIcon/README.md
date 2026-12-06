# PixelIcon

Pixel drawings on a hairline grid: the system's illustration style for values and small accents.

```html
<div data-pixel="heart" data-color="yellow"></div>
<script>Playful1.pixel(el, 'house', { color: 'red', draw: true });</script>
```

- Built-in drawings: `smile`, `house`, `heart`, `bolt` (16 × 13). Pass your own rows of `#` and `.` for others.
- One fill colour per drawing on a `blue` (or black) card; the grid lines are black. `.p1-pixel--bare` hides the grid for small accents on coloured cards.
- `draw: true` lights the cells one by one, 40ms apart.
