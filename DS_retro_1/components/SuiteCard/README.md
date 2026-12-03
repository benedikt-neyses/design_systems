# SuiteCard

Three tall outlined cards for the product suite. Hover fills the card with `--active`, the type turns ink, and a description slides open under the title.

```html
<div class="r1-suite">
  <div class="r1-suitecard"><a class="r1-suitecard__box" href="#">
    <span class="r1-suitecard__icon">…bracket-arrow…</span>
    <span class="r1-suitecard__content"><span class="r1-suitecard__title h3">Venture</span>
      <span class="r1-suitecard__more"><span class="r1-suitecard__desc body">…</span></span></span>
  </a></div> ×3
</div>
<div class="r1-endline"><span class="h4">…</span></div>
```

| Part | Value |
|---|---|
| Fill | background + colour `duration-260` `ease-ui` |
| Description | height 0 → auto and opacity 0 → 1, `duration-300` `ease-tween` (`cubic-bezier(.25,.1,.35,1)`), from `sm` up; always open on phones |
| Card | 2px, 20px radius, min height 380 (`sm`) / 340 (1024+), title at the bottom, icon top-right 16px |
| Grid | 1 column, 3 from `sm`; gap 12 → 32px at 1024 |
| End line | 2px rule, right-aligned text, 24/40px padding |

`.is-hover` fills the card without the description (static demo); `Retro1.suite(card)` runs the description motion.
