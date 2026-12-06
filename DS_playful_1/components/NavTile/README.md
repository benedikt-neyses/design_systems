# NavTile

The numbered colour tile of the sidebar: index top-left, an arrow top-right, the page name at the bottom.

```html
<a class="p1-tile" href="/homes" style="--tile-bg:var(--blue)">
  <span class="p1-tile__top"><span class="p1-tile__index">01</span><svg class="p1-tile__arrow" viewBox="0 0 11 11">…arrow-ne…</svg></span>
  <span class="p1-tile__label">Homes</span>
</a>
```

- One colour per section, in this order: `blue`, `yellow`, `orange`, `green`. The colour belongs to the section everywhere.
- Hover: index, label and arrow turn white and the arrow turns 45° (700ms expo.out). The current page (`aria-current="page"`) loses its fill and keeps a black outline. Sub-menu items are outlined and fill on hover.
- The booking tile `.p1-book` is always `purple` and is the only booking entry point; `.p1-lang` and `.p1-social` are black.
