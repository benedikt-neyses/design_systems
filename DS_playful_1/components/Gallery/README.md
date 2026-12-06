# Gallery

A pinned row that slides sideways while the page scrolls down: an intro card, then columns that pair a photo with a feature list.

```html
<section class="p1-hscroll"><div class="p1-hscroll__pin"><div class="p1-hscroll__track">
  <div class="p1-hscroll__intro p1-card">…</div>
  <div class="p1-hscroll__col"><div class="p1-photo">…</div><div class="p1-features">…</div></div>…
</div></div></section>
<script>Playful1.hscroll(document.querySelector('.p1-hscroll'));</script>
```

- The section grows by the track's overflow plus 400px, and the track moves left in step with the scroll (GSAP pin + scrub in the source). Under 1024 it becomes a swipeable row.
- Alternate photo-on-top and list-on-top columns so the row zigzags.
