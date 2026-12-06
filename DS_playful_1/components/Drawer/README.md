# Drawer

The booking panel: a sand panel with the card radius that slides in from the right over a 50% black scrim.

```html
<button data-drawer-open="#book">Book a room</button>
<div class="p1-drawer" id="book" aria-hidden="true" role="dialog"><div class="p1-drawer__scrim"></div>
  <div class="p1-drawer__panel"><div class="p1-drawer__head"><button class="p1-close" data-close aria-label="Close">…</button></div>…</div></div>
```

- `Playful1.drawer(el).open()` / `.close()`; Esc, the scrim and `[data-close]` close it and focus returns to the trigger.
- Open it from every "Book" action; start its content with an orange ArrowsHeader.
