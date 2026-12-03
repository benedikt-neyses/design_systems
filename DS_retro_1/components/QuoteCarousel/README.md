# QuoteCarousel

A bordered card that cycles quotes every five seconds. The new quote's characters brighten from 20% to full one after another; numbered tabs at the bottom carry a 4px bar that fills linearly over the five seconds. Off screen it pauses, and resumes where it stopped.

```html
<div class="r1-quote">
  <div class="r1-quote__stack">
    <figure class="r1-quote__item"><blockquote class="r1-quote__text h3">“…”</blockquote><figcaption class="r1-quote__cite r1-label">…</figcaption></figure> …
  </div>
  <div class="r1-quote__nav">
    <button class="r1-quote__idx"><span class="r1-quote__bar"><span class="r1-quote__fill"></span></span><span class="r1-label">01</span></button> …
  </div>
</div>
```

| Part | Value |
|---|---|
| Characters | opacity `reveal-char-from` (0.2) → 1, `duration-300` `ease-tween` `cubic-bezier(.25,.1,.35,1)`, `stagger-char` 20ms apart; the outgoing quote dims back to 0.2 |
| Crossfade | items share one grid cell; opacity + visibility `duration-400` `ease-ui`, the incoming one `delay-quote-in` (100ms) late |
| Timer | `duration-quote` 5000ms, bar `scaleX 0 → 1` linear; paused off screen (`.is-paused`) |
| Tabs | 84px wide, 8px apart, label at 30% → 100% opacity over `duration-250` |
| Card | 2px border, 20px radius, padding 80/24 → 108 on `md`, 140 top on `lg`; quote `h3`, first word hung by −0.4em |

Click a tab to jump. `Retro1.quote(el)` returns `{ show(i) }`.
