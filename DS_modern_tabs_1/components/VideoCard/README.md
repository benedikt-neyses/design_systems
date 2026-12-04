# VideoCard

A video link pinned into the scrapbook: an optional black-and-white still with a red player bar under it (play icon, the name in the serif, the title in mono capitals).

```html
<div class="mt1-video" style="--rot:-1deg">
  <div class="mt1-video__thumb"><img src="still.jpg" alt=""></div>
  <button class="mt1-video__player">
    <svg class="mt1-icon">…play-circle…</svg>
    <span class="mt1-video__info"><span class="mt1-video__name">Frank Gehry</span><span class="mt1-video__caption">The Building (2022)</span></span>
  </button>
</div>
```

- Bar `video-red` #db0505 with white text (5.2:1), radius 4px, padding 1.25rem / 1.875rem.
- Stills are greyscale in the source; keep them so the red stays the only colour.
- The bar alone (no thumb) also works as a compact link.
