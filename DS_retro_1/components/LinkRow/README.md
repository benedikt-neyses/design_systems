# LinkRow

The list of releases and sessions: full-width rows between 2px rules. Title in sans 550 (20 → 28px at `md`), a category label pushed right, and a bracketed icon (`bracket-arrow.svg`, or `bracket-play.svg` for video). Hover fills the whole row with `--active` from its middle line, the same fill as the bracket button.

```html
<div class="r1-rows">
  <a class="r1-row" href="#">
    <span class="r1-row__main"><span>Title</span><span class="r1-row__cat r1-label">Platform</span></span>
    <span class="r1-row__icon">…bracket-arrow…</span>
    <span class="r1-row__fill" aria-hidden="true">…same content…</span>
  </a>
</div>
```

- Padding 16px (phone), 16 + 16px sides (`sm`), 26px (`md`), 28px (`lg`, where the row turns horizontal).
- Fill: clip-path `duration-240` `ease-fill`, opacity 140ms with the 120ms return delay.
- `.is-hover` forces the filled state.
