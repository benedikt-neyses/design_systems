# Scrapbook

Under the sheet, the case's buildings are laid out like a scrapbook: framed photos, notes and video cards scattered at slight angles. On desktop you can pick any of them up and throw it.

```html
<div class="mt1-scrapbook">
  <div class="mt1-scrap" data-draggable style="--x:60px;--y:80px;--z:2">
    <div class="mt1-photo" style="--rot:-2deg"><img src="…" alt="…"></div>
    <svg class="mt1-paperclip">…</svg>
  </div>
  <div class="mt1-scrap" data-draggable style="--x:520px;--y:300px;--z:3"><div class="mt1-note mt1-note--xs" …>…</div></div>
</div>
<script>ModernTabs1.auto();</script>
```

- Photos: greyscale, a 6px black frame, rotated a degree or two; a paperclip can pin a corner.
- Drag and throw (1024px and up): edge resistance .75, throw resistance 15000, as in the source's Draggable + Inertia. Below 1024 the items stack and drift with scroll (item n by n × 2% of the width).
- Items rise from 50vh at the end of a folder opening and drop out (.25s power2.in) before it closes.
