# NextWidget

The way to the next case, fixed bottom right: a card in the next case's colour with its name and category, and a yellow Next button. Scroll past the end of the page and the button widens, says "Keep scrolling for the next page", and fills with paper until the next case opens.

```html
<div class="mt1-next mt1-next--fixed" style="--next-bg:var(--folder-purple)">
  <a class="mt1-next__info" href="/louis-kahn"><div class="mt1-next__info-inner">
    <div class="mt1-next__name">Louis Kahn</div><div class="mt1-next__category">Monumental Modernism</div>
  </div></a>
  <a class="mt1-next__action" href="/louis-kahn">
    <div class="mt1-next__action-inner">
      <div class="mt1-next__progress-text"><span>Keep scrolling for the next page</span></div>
      <div class="mt1-next__button"><span>Next</span><svg class="mt1-icon">…arrow-right…</svg></div>
    </div>
    <div class="mt1-next__progress"></div>
  </a>
</div>
<script>ModernTabs1.next(document.querySelector('.mt1-next'), {onNext: function () { location.href = '/louis-kahn'; }});</script>
```

- Card 220 × 180, radius 20px; button 160 × 56 in `folder-yellow` with ink text.
- `.is-overscroll`: card collapses to 56px and drops 4.5rem, button widens to 220px (650ms `ease-out-cubic`); `--progress` moves the paper fill from −100% to 0 (500ms).
- Overscroll counts within 100px of the bottom (deltas clamped to 100), is full at 2000, and `onNext` fires 350ms later.
- `.is-disabled` hides the card for the first 300px of a page.
