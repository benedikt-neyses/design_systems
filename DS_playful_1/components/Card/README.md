# Card

The building block of every page: a flat colour card with big round corners, a label on top and the title and one paragraph at the bottom.

```html
<div class="p1-card" style="--card-bg:var(--yellow)">
  <div class="p1-card__top"><span class="p1-label">Locations</span></div>
  <div class="p1-card__middle">
    <h3 class="title-1">Where the day<br>just works</h3>
    <p class="p1-card__sub subtitle">Optional bold line</p>
    <p class="p1-card__desc body">One short paragraph.</p>
    <div class="p1-card__cta"><a class="p1-cta" …></a></div>
  </div>
  <div class="p1-card__bottom">optional tags or amenities</div>
</div>
```

- One colour per card, at full strength, black text. Neighbouring cards never share a colour. `.p1-card--outline` (sand with a black hairline) gives the eye a rest between loud cards.
- Space is the decoration: leave the middle empty, push content to the bottom (`margin-top:auto`). A small illustration may sit top-right.
- Cards sit in `.p1-row` grids (`--2`, `--units`, `--3`) with one `gutter` between them, mixed with Photo cards of the same height.
