# Footer

The bottom of the last folder cover: a row of wind roses that turn to face the pointer, then a line with a drawn scale bar, the year and a credit.

```html
<div class="mt1-footer">
  <div class="mt1-footer__roses"><span class="mt1-rose"><svg>…</svg></span>…</div>
  <div class="mt1-footer__bottom">
    <svg class="mt1-footer__scale" role="img" aria-label="Scale 0 to 32">…scale.svg…</svg>
    <span class="mt1-footer__year">© 2026</span>
    <span class="mt1-footer__credit">Made by <a href="#">your studio</a></span>
  </div>
</div>
```

- Everything is `currentColor`, so it takes the cover's text colour.
- Roses: up to 80px wide, .75rem apart, 3.75rem above the line; `.mt1-rose--hide-mobile` drops some under 480px.
- Line: `.footer` style (mono .75rem uppercase), scale bar 8.75rem. The year hides under 768px.
- The source's credit carries the studio's logo; the system leaves a text credit.
