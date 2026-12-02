# DS_modern_1

An architecture-software system extracted from [heronaiapp.com](https://heronaiapp.com/): warm paper divided by grey hairlines, ruler ticks and corner plus marks, isometric line drawings with dashed construction lines, one orange, a bold uppercase grotesque, Geist Mono for everything technical, and buttons that dissolve in 10px pixels.

Live reference (tokens, type specimens, every component running with its real motion): https://claude.ai/artifact/TH5rsxo7w9uwawDgTnhMRm

## What's here

| Path | What |
|---|---|
| `tokens.css` | Every token as a CSS custom property, `@font-face` for the shipped fonts, and one class per type style (`.h1` … `.mono-10`) with the source's tablet and mobile steps. Load this first. |
| `tokens/tokens.json` | Tokens as lists with usage notes (the format the live reference reads). Sizes are px at the 1728px reference. |
| `tokens/tokens.dtcg.json` | The same tokens in W3C Design Tokens (DTCG) format, for Tokens Studio / Style Dictionary. Easings are `cubicBezier` arrays. |
| `fonts/` | Geist and Geist Mono as variable WOFF2 (SIL OFL, licence in `OFL.txt`). `fonts/licensed/` holds an optional `licensed.css` for BT Grotesk; the font files are git-ignored. |
| `components/bundle.css` | All component styles (`.m1-*`), sized on the source's fluid unit `--u` (10px at 1728, 834 and 393px wide; component READMEs write it as `rem`). Its first block repeats the fluid sizes and type classes and inlines the paper, pixel and grid textures as data URIs, so it works on its own wherever the tokens are flattened to px. |
| `components/bundle.js` | Framework-free motion runtime, `window.Modern1`: word reveals in line masks, fade-ups, image reveals, hairline and dashed-rule draws, scrubbed statement, pixel-fill buttons, illustration stroke draws, marquee, accordion, auto-hiding header, crosshair cursor, page transition, looping network, smooth wheel scroll. Web Animations API, timings read from the tokens. |
| `components/index.d.ts` | Types for the runtime. |
| `components/<Name>/` | `README.md` usage rules and a `preview.html` you can open directly in a browser. |
| `assets/Icons/` | UI icons from the source (arrows, corner ticks, plus, accordion, hexagon and map badges, x-mark, point, status check). |
| `assets/Illustrations/` | The four problem illustrations (with their stroke classes), the floor plan and the dashed network. |
| `assets/Textures/` | The paper-grain tile, the 20-frame pixel-mask sprite, dashed-rule and ruler-tick tiles, the corner-frame tile. |
| `BRAND.md` | The brand book: voice, colour, type, layout, shape, motion, states, iconography. |

## Use it

```html
<link rel="stylesheet" href="DS_modern_1/tokens.css">
<link rel="stylesheet" href="DS_modern_1/components/bundle.css">
<script src="DS_modern_1/components/bundle.js"></script>

<body class="m1-root">
  <section class="m1-sechead" data-reveal-group>
    <i class="m1-line m1-line--h m1-line--bot" data-reveal="line"></i>
    <p class="m1-sechead__eyebrow mono-12" data-reveal="fade-up">Problems</p>
    <h2 class="h2 m1-heading" data-reveal="words">Your design tools do what you tell them</h2>
  </section>
  <script>Modern1.auto(); Modern1.smoothScroll();</script>
</body>
```

Components: Header, HeroBlock, SectionHead, ProblemCard, Statement, FeatureList, Accordion, CTA, Footer, ButtonFill, ButtonSlide, Input, InfoCard, Callout, TaskCard, Network, Cursor, PageTransition, plus the Lines, Illustrations and Motion references.

## How it was extracted

From the live site on 2026-12-02: the Webflow stylesheet and the page's inline style blocks (every custom property, keyframe, transition, mask and media query), computed styles at 1728 x 842, GSAP 3.12 tweens captured at run time (duration, ease, stagger, offsets and ScrollTrigger starts for every reveal), Lenis settings, the inline SVGs, the pixel-mask sprite and the paper tile, and the font files (inspected only). GSAP curves are reproduced exactly as CSS `linear()` with a cubic-bezier fallback; CSS curves are copied verbatim. The site's app script is obfuscated, so motion was measured from the running page rather than read from source.

Not captured, so not included: the loader animation, and the per-stroke timings of the fourth ("slow") illustration, which follow the build order of the other three and are marked as inferred in `bundle.js`. Sample copy is generic; no logo, wordmark, client logos or photography are included.

## Fonts and licences

| Role | Source font | Licence | Ships with |
|---|---|---|---|
| Sans (headings 600/700, text 500) | BT Grotesk, Brand Type | Commercial | Geist (SIL OFL), closest free match in width and squared terminals |
| Mono (labels, buttons, indices) | Geist Mono Medium | SIL OFL | Geist Mono, the source face itself |

With a BT Grotesk licence: drop the files into `fonts/licensed/` (names in its README) and add `<link rel="stylesheet" href="DS_modern_1/fonts/licensed/licensed.css">` after `tokens.css`. `--font-sans` already lists BT Grotesk first.
