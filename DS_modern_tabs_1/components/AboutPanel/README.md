# AboutPanel

The About page as a paper panel over everything: a display statement and a rotating photo gallery on the left, the serif essay and a hand-drawn signature on the right, a dark close button top right.

```html
<div class="mt1-about"><div class="mt1-about__inner">
  <div class="mt1-about__close"><button class="mt1-close mt1-close--dark" aria-label="Close">…</button></div>
  <div class="mt1-about__content">
    <div class="mt1-about__left">
      <h1 class="about-title">Say the word…</h1>
      <div class="mt1-gallery">
        <div class="mt1-gallery__inner"><div class="mt1-gallery__images"><img …><img …></div></div>
        <div class="mt1-gallery__captions"><p>…</p><p>…</p></div>
      </div>
    </div>
    <div class="mt1-about__right">
      <div class="mt1-about__desc body"><p>…</p></div>
      <div class="mt1-about__signature" data-mt1-signature><svg>…path…</svg><p>Name, Founder of <a href="#">Studio</a></p></div>
    </div>
  </div>
  <div class="mt1-about__bg"></div>
</div></div>
```

- Ground `paper` #fdfaf7, text `ink`. Statement `.about-title` (display 3.25rem); essay `.body` with indented paragraphs.
- Gallery: every 5s the image slides up out (yPercent −110) and the next in from 110, .6s power2.out; captions crossfade.
- Signature draws in 2.4s on view. Its caption is `signature` #b4b4b4 (1.99:1, decorative); keep reading text out of it.
- `ModernTabs1.about(el).enter()` / `.leave()` play the panel's page transitions.
