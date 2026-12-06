# MobileMenu

Under 1024px the sidebar folds into a bar and the same tiles wipe down over the page from the burger.

```html
<ul class="p1-menu" id="menu"><li><a class="p1-tile" …></a></li>…<li><button class="p1-book">…</button></li></ul>
<script>Playful1.menu(document.querySelector('.p1-sidebar'));</script>
```

- The panel is revealed with a top-down clip-path (1s power2.inOut); its items rise 40px and fade in, 70ms apart. Closing reverses the wipe.
- The burger morphs to a cross (`.is-open`). Tiles grow to full width with 14px labels.
