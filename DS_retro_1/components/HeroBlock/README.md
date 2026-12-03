# HeroBlock

The opening: a two-line display title that swipes in, a bracketed year set as a superscript label, then a card with two headings split by a 36-degree slash and a 2:1 illustration. The title is sticky and drifts up at half the scroll speed while the card slides over it.

```html
<section class="r1-hero"><div class="r1-container">
  <h1 class="r1-hero__title display-hero r1-lines" data-parallax="hero">
    <span class="r1-swipe"><span class="r1-swipe__text">Year in</span></span>
    <span class="r1-swipe r1-swipe--delayed"><span class="r1-swipe__text">Review<span class="r1-sup label-big">[ 2026 ]</span></span></span>
  </h1>
</div></section>
<div class="r1-container"><div class="r1-herocard">
  <div class="r1-herocard__head"><h2 class="h3">…</h2><p class="r1-herocard__aside h3">…</p></div>
  <figure class="r1-herocard__figure">…svg…</figure>
</div></div>
```

| Part | Value |
|---|---|
| Title | `display-hero`: `clamp(5rem, 1rem + 15.5vw, 15.5rem)` from 420px (4rem below), weight 550, line-height .84em; each line is a `.r1-swipe` box of 1.06em |
| Swipe | bar `translateY(101%)` → `-101%` while the text unclips bottom-up, `duration-800` `ease-swipe` `cubic-bezier(.77,0,.18,1)`; line 2 is `delay-swipe-line2` (250ms) late; starts in view, once |
| Year | `label-big` 32/30 weight 400, `[ ]` typed as text, lifted -.55em, 24px after the word |
| Parallax | `scrollY` 0 → 1000 maps to `translateY(0 → -500px)`, clamped (`data-parallax="hero"`) |
| Card | 2px border, `radius-card` 20px, padding 30/40, the aside rule 2 x 112px at 36 degrees, 64px left of the text; figure 2:1 |

The source draws a 3D Spline scene in the card; here the figure slot takes any SVG (the preview uses `assets/Illustrations/horizon.svg`).
