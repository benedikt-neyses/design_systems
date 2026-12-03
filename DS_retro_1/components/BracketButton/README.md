# BracketButton

Every action is a word between square brackets. The brackets are CSS borders (2px, 10px arms, 36px tall) so they always match the text colour. On hover an `--active` panel opens from the middle line outwards and the label turns ink.

```html
<a class="r1-btn" href="#">
  <span class="r1-btn__face">Read more<span class="r1-btn__icon">…arrow-ne…</span></span>
  <span class="r1-btn__fill" aria-hidden="true"><span class="r1-btn__face">Read more<span class="r1-btn__icon">…</span></span></span>
</a>
```

| Variant | Markup | Notes |
|---|---|---|
| Bracket button | `.r1-btn` | label 17px / 500 / +0.08em uppercase, `arrow-ne.svg` 10px after it |
| Pill | `.r1-pill` | the header CTA: filled at rest, the fill collapses on hover (the inverse of the button) |
| Icon link | `.r1-ibtn` | 38px brackets around a 20px icon (footer socials) |

The hover fill (shared by buttons, link rows and the Join CTA):

- `clip-path: var(--fill-closed)` → `var(--fill-open)`, i.e. `polygon(0 50%,100% 50%,100% 50%,0 50%)` → `polygon(0 0,100% 0,100% 105%,0 105%)` in `duration-240` `ease-fill` (`cubic-bezier(.55,.045,.37,.96)`).
- Opacity 140ms `ease`, delayed `delay-fill-in` (120ms) on the way back, 0ms on the way in, so the panel never flashes.
- `.is-hover` forces the state (used here).
