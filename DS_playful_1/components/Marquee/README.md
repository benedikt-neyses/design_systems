# Marquee

A rounded colour band of short benefits that loops sideways, separated by bolt and diamond icons.

```html
<div class="p1-marquee" style="--marquee-bg:var(--red);--marquee-ink:var(--yellow);--marquee-icon:var(--yellow-light)">
  <div class="p1-marquee__track"><span class="p1-marquee__item"><span class="marquee">24/7 security</span><svg viewBox="0 0 18 18">…bolt…</svg></span>…</div>
</div>
```

- 100px/s (`data-speed` multiplies), `data-reverse` for the second band, `data-hover-pause` to stop on hover. The runtime fills the band and clones the track for a seamless loop.
- Pairs from the source: `red` with `yellow` text, `blue` with `green-light`. These are decorative pairs below AA; keep each word to two or three, and say the same things in readable text elsewhere.
- Use them as dividers between sections, never two in a row.
