# Footer

Ink band under everything: hairline rules (1px, the only 1px lines on the page) around a row of small links and the social icons in 38px brackets, then the fine print.

```html
<footer class="r1-footer"><div class="r1-container r1-footer__inner">
  <div class="r1-footer__band">
    <nav class="r1-footer__links small"><a href="#">Terms</a> …</nav>
    <div class="r1-footer__social"><a class="r1-ibtn" href="#">…icon…</a> …</div>
  </div>
  <div class="r1-footer__fine fine"><p>…</p></div>
</div></footer>
```

- Links `small` 14px, underline on hover; fine print `fine` 13px at 1.5.
- Band and fine print get 40px side padding from `md`; on phones the links stack above the socials.
- Social marks are not shipped (trademarks); put your own 20px icons in `.r1-ibtn`.
