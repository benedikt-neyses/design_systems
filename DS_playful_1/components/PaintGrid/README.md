# PaintGrid

A grid of hairline boxes with a few painted in brand colours. Visitors can click a box to paint it, or hold and sweep to paint many.

```html
<div class="p1-paint" data-paint></div>  <!-- give the parent a height -->
```

- The short side holds 10 boxes (9 under 1024; `data-boxes` to override). Six colours are seeded evenly with ±25% jitter and rotate on each rebuild.
- It is the footer's stage; keep it to one per page.
