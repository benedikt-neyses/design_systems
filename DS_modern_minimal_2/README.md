# DS_modern_minimal_2

A defence-tech system extracted from [shift5.io](https://shift5.io/): signal orange against near-black ink and concrete grey, one weight of tight grotesque at enormous sizes, an uppercase mono for everything technical, hairline grids that draw themselves, line-drawn illustrations, film grain, and long exponential reveals out of clip-path masks.

Live reference (tokens, type specimens, every component running with its real motion): https://claude.ai/artifact/7BpY7YnTXNcQdTPL5BmF8a

## What's here

| Path | What |
|---|---|
| `tokens.css` | Every token as a CSS custom property, `@font-face` for the free fonts, and one class per type style (`.display-xl`, `.mono` …) with the source's fluid sizes per breakpoint. Load this first. |
| `tokens/tokens.json` | Tokens as lists with usage notes (the format the live reference reads). |
| `tokens/tokens.dtcg.json` | The same tokens in W3C Design Tokens (DTCG) format, for Tokens Studio / Style Dictionary. Easings are `cubicBezier` arrays. |
| `fonts/` | Free stand-ins as variable WOFF2 (Inter Tight, Azeret Mono, Newsreader; SIL OFL). `fonts/licensed/` holds an optional `licensed.css` for the real commercial faces; the font files themselves are git-ignored. |
| `components/bundle.css` | All component styles (`.mm2-*`), sized on the source's fluid unit (`--u` = 100vw / 144 from 750px, 100vw / 39 below; component READMEs write it as `rem`, 10px at 1440), with its breakpoints (750 / 1025 / 1280 / 1440px). |
| `components/bundle.js` | Framework-free motion runtime, `window.ModernMinimal2`: text splitting and reveals, clip-path masks, hairline and stroke draws, menu, slider, header, modal, loader, grain, the Perlin field shader, smooth wheel scroll, grid overlay. Built on the Web Animations API, timings read from the tokens. |
| `components/index.d.ts` | Types for the runtime. |
| `components/<Name>/` | `README.md` usage rules and a `preview.html` you can open directly in a browser. |
| `assets/Icons/` | Source UI icons (arrows, close, play, select, the parenthesis brackets) plus a drawn stand-in for the Aux Mono slash. |
| `assets/Illustrations/` | The 35 line illustrations from the source sprite, `currentColor`, ids namespaced. `assets/illustrations.js` bundles them for `data-illustration`. |
| `assets/Shaders/` | The contact section's Perlin noise shader (vertex + fragment). |
| `BRAND.md` | The brand book: voice, colour, type, layout, shape, motion, states, iconography. |

## Use it

```html
<link rel="stylesheet" href="DS_modern_minimal_2/tokens.css">
<link rel="stylesheet" href="DS_modern_minimal_2/components/bundle.css">
<script src="DS_modern_minimal_2/assets/illustrations.js"></script>
<script src="DS_modern_minimal_2/components/bundle.js"></script>

<body class="mm2-root">
  <section data-reveal="center bottom">
    <h1 class="mm2-display-xl"><span data-split="chars">Op</span><span class="mm2-slash" aria-hidden="true"><span>/</span></span></h1>
    <p class="mm2-lead" data-split="lines">Mission data, decoded at the edge.</p>
    <span class="mm2-line mm2-line--bottom" data-line="x"></span>
  </section>
  <script>ModernMinimal2.auto(); ModernMinimal2.grain(); ModernMinimal2.smoothScroll();</script>
</body>
```

Components: Header, MenuPanel, HeroBlock, StatusPanel, ExploreTile, NewsRow, SolutionSlider, InsightsBlock, ContactPrompt, FormFields, Buttons, Footer, Loader, PostQuote, Illustrations, plus the Motion reference.

Press Cmd/Ctrl+G on any page that calls `gridOverlay()` to see the 36-column grid.

## How it was extracted

From the live site on 2026-12-02: the five Astro stylesheets (every custom property, keyframe and media query), computed styles at 1440 and 390px, the app bundle (GSAP 3.14 with ScrollTrigger, SplitText, CustomEase and Flip; every tween's duration, ease, stagger, offset and trigger), the site's custom default ease, its virtual-scroll settings, the grain canvas and Perlin shader sources, the SVG sprite, and the font files (inspected only). GSAP curves are reproduced exactly as CSS `linear()` (sampled from the GSAP functions, max error 0.004) with a cubic-bezier fallback. Sample copy is generic; no source articles, product names or logo are included.

## Fonts and licences

All three source faces are commercial. The system ships free alternatives, picked for matching width and texture, and loads the real faces first if you own them:

| Role | Source font | Licence | Ships with |
|---|---|---|---|
| Sans (all headings and text, weight 500) | NON Sans Medium, Non Foundry | Commercial | Inter Tight 500 (SIL OFL) |
| Mono (labels, copy, buttons) | Aux Mono, ATK Studio | Commercial | Azeret Mono 400 (SIL OFL) |
| Serif (article pull quotes only) | PP Editorial New Light, Pangram Pangram | Commercial | Newsreader 300 at opsz 72 (SIL OFL) |

With licences: drop the files into `fonts/licensed/` (names in its README) and add `<link rel="stylesheet" href="DS_modern_minimal_2/fonts/licensed/licensed.css">` after `tokens.css`. The family stacks already list the licensed names first. The `.mm2-slash` glyph switches from the drawn SVG to the real Aux Mono slash automatically.
