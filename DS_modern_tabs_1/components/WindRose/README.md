# WindRose

Small compass drawings (`assets/Illustrations/rose-*.svg`) that each rotate to point at the cursor, like a row of needles finding north.

```html
<span class="mt1-rose"><svg viewBox="0 0 100 100">…</svg></span>
<script>ModernTabs1.auto();</script> <!-- or ModernTabs1.rose(el) -->
```

- Angle = atan2 from the rose's centre to the pointer, + 90deg − 45deg (`wind-rose-offset`), so the drawn needle (at 45deg) points at the cursor.
- White 1.5px line drawings with hatched halves; inline them so `currentColor` applies.
- Static under reduced motion. The source's roses are its own drawings; these four are original redraws in the same spirit.
