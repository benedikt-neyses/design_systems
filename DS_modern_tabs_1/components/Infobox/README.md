# Infobox

The caption that pops up beside a scrapbook image: a blue speech card with the description in the serif and the source in faded mono.

```html
<div class="mt1-infobox"><div class="mt1-infobox__wrapper"><div class="mt1-infobox__inner">
  <p class="mt1-infobox__desc">The living room cantilevers over the slope…</p>
  <p class="mt1-infobox__source">Photo: …</p>
</div></div></div>
```

- `folder-blue` with white text (6.9:1), radius 20px, a small pointer on the side facing the image. `.mt1-infobox--below` moves it under the image on narrow screens.
- In and out in 150ms. The popup it lives in has an 85% black `scrim` (700ms fade) and a `CloseButton`.
- Description → source gap 5rem; the source line is mono .875rem at 50% opacity. Max width `popup-sidebar` (14rem).
