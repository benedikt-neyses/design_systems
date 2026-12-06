# Pill

Two pills: the outlined label that names a card, and the small filled tag for a state.

```html
<span class="p1-label">Locations</span>
<div class="p1-tags"><span class="p1-tag">Coming soon</span><span class="p1-tags__and">and</span><span class="p1-tag" style="--tag-bg:var(--coral)">Move-in ready!</span></div>
```

- Every card starts with a label, top-left, outlined in its ink colour. As a link (`a.p1-label`) it fills black on hover: the footer links.
- Tags are bold, 12px, on `sand` (later), `coral` (now) or `green-light` (scarcity). Join two with a bold "and".
