# FolderStack

The home index: one folder per category, stacked front to back, each with the tabs of its cases sticking out of the top. Hovering a tab tilts everything in front of it back, so the folder you are pointing at comes forward; clicking opens it.

```html
<div class="mt1-stack" style="--n:4">
  <div class="mt1-stack__group" style="--i:0;--rest:3">
    <div class="mt1-stack__inner">
      <div class="mt1-stack__cover" style="--cover-bg:var(--folder-blue)">
        <p class="mt1-stack__desc">Buildings that grow out of their site…</p>
        <div class="mt1-stack__category"><span>Organic &amp; Early Modernism</span><svg class="mt1-icon">…chevron…</svg></div>
      </div>
      <a class="mt1-stack__page" href="#frank-lloyd-wright" style="--p:0;--page-bg:var(--folder-blue)">
        <div class="mt1-stack__page-bg"></div>
        <div class="mt1-stack__page-header"><!-- one .mt1-tag per case in the group, others .is-ghost --></div>
        <div class="mt1-stack__unfold"></div>
      </a>
      <!-- one .mt1-stack__page per case -->
    </div>
  </div>
  <!-- the last group's cover can hold the .mt1-footer -->
</div>
<script>ModernTabs1.stack(document.querySelector('.mt1-stack'), {onOpen: function (e) { /* e.group, e.page, e.api.leave(...) */ }});</script>
```

The hover machine (a port of the source's stack store):

- Hover page *p* of group *g*: groups after *g* get `.is-rotated` (rotateX −3deg, translateZ), pages before *p* in *g* get `.is-rotated`, the cover gets `.is-rotated`, and `.is-hovered` (sheen + `shadow-stack`) when *p* is the first page.
- Hover the right third (`.mt1-stack__unfold`): groups after *g* also get `.is-unfolded` and shorten, so *g*'s description shows; its chevron turns down.
- With nothing hovered the last group is unfolded.
- All of it is CSS: 650ms `ease-out-cubic`.

Sizes: width 90% (100% ≤1024), front group `80vh`, groups `stack-group-offset` (60px) apart, perspective 3000px. Each group's colour is its first case's colour.
