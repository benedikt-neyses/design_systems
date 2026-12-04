# Tag

The folder tab: a case name in the light serif on a colour label with curved shoulders. Every case owns one colour, and its tab, folder and sheet holes all use it.

```html
<div class="mt1-tag" style="--tag-bg:var(--folder-blue);--tag-color:var(--white)">
  <svg class="mt1-tag__side mt1-tag__start" viewBox="0 0 62 44" preserveAspectRatio="none" aria-hidden="true"><path d="…tag-side…" fill="currentColor"/></svg>
  <div class="mt1-tag__middle"><span>Frank Lloyd Wright</span></div>
  <svg class="mt1-tag__side mt1-tag__end" …same path…></svg>
</div>
```

- Height `tag-height` (44px; 2.25rem ≤768). Each shoulder is `tag-height × 1.409` wide, from `assets/Icons/tag-side.svg`; the start is the same path mirrored.
- Text white on every folder colour except `folder-yellow`, which takes black.
- **Ghost tabs.** A folder page carries the tabs of every case in its group, but only its own is visible (`.is-ghost` = opacity 0, still in the flow). That is how tabs line up side by side without overlapping and without absolute positioning.
- Shoulders overlap the label by 1px (`translate(-1px)`, `scaleY(1.01)`) to hide hairline seams.
