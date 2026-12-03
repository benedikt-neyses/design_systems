# CTACard

The two invitation cards near the end. Text and a bracket button on the left, a toy on the right that answers the pointer.

- **Partnerships (eyes):** a 4 × 3 grid of discs, each covered by an ink lid with a 2px rim. Hover a disc and its lid springs up-left by 40% to uncover it; leave and it settles back.
- **Careers (rings):** seven nested circles in a frame. They lean toward the pointer, the inner ones further, and the frame's ink outline crops everything else.

```html
<div class="r1-ctacard">
  <div class="r1-ctacard__text"><h2 class="r1-ctacard__title h2">…</h2><p class="r1-ctacard__body body">…</p><div class="r1-ctacard__cta">…r1-btn…</div></div>
  <div class="r1-eyes"><div class="r1-eye"><div class="r1-eye__disc"><div class="r1-eye__lid"></div></div></div> ×12</div>
</div>
<div class="r1-ctacard r1-ctacard--rings">
  <div class="r1-ctacard__text">…</div>
  <div class="r1-rings"><div class="r1-rings__frame"><div class="r1-rings__ring"></div> ×7</div></div>
</div>
```

| Toy | Value |
|---|---|
| Eye open | lid to `translate(-40%, -40%)` on `spring-eye-open` (stiffness 500, damping 25): it overshoots |
| Eye close | back to 0 on `spring-eye-close` (550, 46.9): critically damped, no bounce |
| Eye size | disc 9.23vw (phone) → `min(48px, 3.33vw)` on `md`, cell padding `min(26px, 1.81vw)` |
| Rings | sizes 68 58 48 38 28 20 10%, the 68% one ink-filled, the 10% one filled; the target is the pointer offset from the frame centre, clamped to its radius, eased with `lerp-rings` 0.15 per frame |
| Ring factors | frame .02, rings .32 .42 .52 .62 .72 .8 .9 of the offset |
| Rings run | only while the card is within 10% of the viewport |
| Card | 2px, 20px radius; 426px tall on `md`, padding 108/74/108/108 |
