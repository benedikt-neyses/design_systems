# HeroBlock

The home opener: a giant two-line display title centred over the folder stack, with a short serif description in `gray` under it. It loads with the characters rising out of their line masks.

```html
<section class="mt1-hero">
  <div class="mt1-hero__inner">
    <h1 class="mt1-hero__title hero-title">American Modernism</h1>
    <p class="mt1-hero__desc par-1">A study of early twentieth-century American architects…</p>
  </div>
</section>
<script>ModernTabs1.homeIntro(document.querySelector('.mt1-hero'), document.querySelector('.mt1-stack'));</script>
```

- Title: `.hero-title`, width × .119 (≈163px at 1440), uppercase, line height .8. Keep it to two words or two short lines.
- Description: `.par-1`, max 50rem, `gray` #787a7f. That pair is 4.09:1, the source's own; keep it to this one line, or switch to `paper`.
- Gap title → description 2.5rem (1.25rem under a 2:1 aspect).
- Motion: chars yPercent 100 → 0 with opacity, .9s power4.out, line n starting at .4 + n × .2s; description from 2rem at .9s.
