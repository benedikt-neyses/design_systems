# CaseFolder

An open case: the folder in the case's colour, the cover swung open to the left, the dossier sheet inside, and the cases of the same category as vertical tabs down the right edge.

```html
<h1 class="mt1-case-title heading-1" id="title">Frank Gehry</h1>
<div class="mt1-folder" data-title="#title" style="--case-color:var(--folder-green);--first-color:var(--folder-green)">
  <div class="mt1-folder__inner">
    <div class="mt1-folder__tabs"><div class="mt1-folder__tabstrip">
      <div class="mt1-folder__tabpage is-active" style="--bg-color:var(--folder-green)"><!-- .mt1-tag per case, others .is-ghost --></div>
      <div class="mt1-folder__tabpage" style="--bg-color:var(--folder-purple)">…</div>
    </div></div>
    <!-- Sheet -->
  </div>
  <div class="mt1-folder__cover">
    <div class="mt1-folder__front"><div class="mt1-folder__front-overlay"></div><div class="mt1-folder__front-shadow"></div></div>
    <div class="mt1-folder__back"></div>
    <div class="mt1-folder__shadow"></div>
  </div>
</div>
<script>var f = ModernTabs1.folder(document.querySelector('.mt1-folder')); f.open();</script>
```

- The tab strip is rotated 90deg and runs down the right edge; the active tab is the case's own, the rest lift 10px with `shadow-tab-lift` on hover (325ms).
- `open()`: 1.5s power3.inOut. Cover rotateY 0 → −180deg about its left edge, shadow pulse (`shadow-cover`) .25s → .9s, title chars from the left at .65s, tabs rise at .85s, scrapbook items from 50vh at 1s.
- `close()` plays it back; `turn(swap)` closes the cover, runs `swap()` (put the next case in), and opens again; `rise()` is the folder-next entrance (folder from the bottom of the window, sheet 10rem behind it).
- The case name above uses `.heading-1`; split into chars by the runtime.
