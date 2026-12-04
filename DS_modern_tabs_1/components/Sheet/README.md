# Sheet

The dossier page inside a folder: warm paper with punch holes in the case colour, a tilted portrait held by a paperclip, the facts in mono, and the story in the light serif with a drop cap.

```html
<div class="mt1-sheet-wrap">
  <div class="mt1-sheet mt1-sheet--a4" style="--case-color:var(--folder-green)">
    <div class="mt1-sheet__inner">
      <div class="mt1-sheet__left">
        <div class="mt1-sheet__photo"><img src="portrait.jpg" alt="…"><svg class="mt1-paperclip">…</svg></div>
        <div class="mt1-sheet__facts">
          <div class="mt1-sheet__fact"><p>Born:</p><p>February 28, 1929, Toronto, Canada</p></div>
        </div>
      </div>
      <div class="mt1-sheet__right"><div class="mt1-sheet__text"><p>…</p><p>…</p></div></div>
    </div>
    <div class="mt1-sheet__clip" aria-hidden="true"><span></span>…9 holes…</div>
    <div class="mt1-sheet__grain" aria-hidden="true"></div>
  </div>
</div>
```

- Paper `sheet` #fffcf9, text `ink` (17.2:1). An A4 page (`--sheet-aspect` 210/297) from 1025px with `.mt1-sheet--a4`.
- Punch-hole margin `sheet-clip` (80px) with a 1px `sheet-margin` line; holes are `--case-color`.
- Portrait tilted −1.5deg about its bottom-left corner; paperclip 1.25rem wide, 2rem from the right, 1rem above.
- Text `.sheet-text` (1.75vw, 24px at 1440), paragraphs 2.75rem apart, the first with a 5em drop cap and the rest indented 2.5rem.
- Padding `sheet-pad` 90px (3rem below 1440, 1.5rem ≤480). Below 768px the columns stack.
