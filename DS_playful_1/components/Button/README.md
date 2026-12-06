# Button

The CTA: a black pill with a white label and a ↗ arrow. On hover three colour layers rise through it with a wobbly edge and the last one stays; the arrow nudges up-right.

```html
<a class="p1-cta" href="#" data-fill="yellow"><span>See the rooms</span><svg class="p1-arrow" viewBox="0 0 18 17">…</svg></a>
<a class="p1-strip" href="#"><span>How we live</span><svg class="p1-arrow">…</svg></a>
```

- `data-fill` names the colour that stays (a token name or hex; default `purple`). The label turns black once filled; add `data-fill-ink="white"` for dark fills like `blue-dark`.
- Keep CTAs black on every ground, photos included; use `.p1-cta--light` only on black, `.p1-cta--outline` for quiet secondary links, `aria-disabled="true"` for sold out.
- `.p1-strip` is a full-width black pill with one centred link, between sections. `data-no-fill` turns the wave off.
- One CTA per card, at the bottom, after the description.
