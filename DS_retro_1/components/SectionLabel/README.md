# SectionLabel

How every section opens: a 2px rule with a label row (`Part [01]` on the left, the section name on the right), then a large title and an indented body. As the rule scrolls up past 20-30% of the viewport the label row lifts 50px on a stiff spring, so it tucks under the header.

```html
<section id="data" data-section data-active-color="#fb8569">
  <div class="r1-seclabel"><div class="r1-seclabel__row"><span class="r1-label">Part [02]</span><span class="r1-label">Data</span></div></div>
  <div class="r1-intro">
    <h2 class="r1-intro__title h2">The year by the numbers</h2>
    <div class="r1-intro__body body"><p>…</p></div>
  </div>
</section>
```

| Part | Value |
|---|---|
| Rule | 2px `currentColor`, label row 16px below |
| Lift | progress = 1 − top / viewport height; 0.2 → 0.3 maps to y 0 → `section-label-rise` (-50px), smoothed by `spring-label` (stiffness 1000, damping 100, mass 1) |
| Title | `h2`: 45 → 64px at `md`, 550, line-height 1, max 330 → 560px |
| Body | `body` 16 → 20px at 1.25em, indented 84px from `sm`, 44px below the title |
| Two-column | `.r1-split` puts the intro beside a card, with `.r1-split__sticky` (top 80px) |

The section's `data-active-color` sets `--active` when its box crosses the middle of the viewport (see DotField).
