# StatCard

A square card for one figure: an illustration on top, a 2px rule, then the number (rolled by the odometer) and an uppercase caption. The tile counter sets a figure in bordered cells like a flip clock, with a filled first cell and a dotted last one.

```html
<div class="r1-card r1-stat">
  <div class="r1-stat__art">…svg…</div>
  <div class="r1-stat__body">
    <div class="r1-stat__num" data-odometer data-value="6,017">6,017</div>
    <div class="r1-stat__cap">Companies funded</div>
  </div>
</div>
```

| Part | Value |
|---|---|
| Card | 2px `currentColor` border, `radius-card` 20px, ink fill, square |
| Number | display stack, 600, `clamp(48px, 7vw, 96px)`, −0.03em, tabular |
| Caption | label stack 500, `clamp(18px, 2.2vw, 30px)`, +0.08em, uppercase |
| Tiles | 2px cells, 12px outer radius; cell 1 filled `currentColor`, the last `--dot-pitch-static` dots |
| Variants | `.r1-stat--plain` hides the art |

The source animates these cards with Lottie files. They are not redistributable, so the art slot takes any SVG; the motion here is the odometer roll (`duration-2000` `ease-odometer`, 300ms late).
