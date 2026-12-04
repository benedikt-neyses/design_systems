# DS_modern_tabs_1

A case-file system extracted from [mosbyfiles.com](https://www.mosbyfiles.com/): a near-black desk, one flat saturated folder colour per subject, curved tabs carrying names in a light serif, folders stacked by category that tilt back under the pointer, covers that swing open onto a punched paper dossier, tall condensed capitals for names, mono for facts, and a scrapbook of black-and-white photos and pastel notes you can throw around.

Live reference (tokens, type specimen, every component running with its real motion): https://claude.ai/artifact/LhDHUPtJjrGicpuSCRT3SH

## What's here

| Path | What |
|---|---|
| `tokens.css` | Every token as a CSS custom property, `@font-face` for the shipped fonts, the source's root-size and gutter steps (320 / 768 / 1024 / 1025 / 1440 / 1920), and one class per type style (`.hero-title`, `.heading-1` … `.footer`). Load this first. |
| `tokens/tokens.json` | Tokens as lists with usage notes and contrast ratios (the format the live reference reads). Sizes are px at the 1440 reference width. |
| `tokens/tokens.dtcg.json` | The same tokens in W3C Design Tokens (DTCG) format, for Tokens Studio / Style Dictionary. Easings are `cubicBezier` arrays. |
| `fonts/` | Sofia Sans Extra Condensed and Fraunces (variable, stand-ins for the source's Klim faces) and IBM Plex Mono (the source's own). Licences in `OFL.txt`. `fonts/licensed/` holds an optional `licensed.css` for Founders Grotesk and Signifier; the font files are git-ignored. |
| `components/bundle.css` | All component styles (`.mt1-*`), self-sufficient: it repeats the weight knobs and responsive steps so it also works over a flattened token export. |
| `components/bundle.js` | Framework-free motion runtime, `window.ModernTabs1`: the source's GSAP timelines (home load, folder open / close, page turn, folder rise, case title, About, gallery) replayed with the Web Animations API, a SplitText-style splitter, the folder-stack hover machine, header hide on scroll, overscroll-to-next, drag and throw, wind roses, and the signature stroke. |
| `components/index.d.ts` | Types for the runtime. |
| `components/<Name>/` | `README.md` usage rules and a `preview.html` you can open directly in a browser. |
| `assets/Icons/` | The tab shoulder, chevron, paperclip and scale bar (the source's own paths) plus play, close and arrow (Apache 2.0 icon sets the source uses). |
| `assets/Illustrations/` | Original stand-ins: four wind roses, two placeholder photographs, a signature stroke. |
| `BRAND.md` | The brand book: voice, colour, type, layout, shape, motion, states, iconography. |

## Use it

```html
<link rel="stylesheet" href="DS_modern_tabs_1/tokens.css">
<link rel="stylesheet" href="DS_modern_tabs_1/components/bundle.css">
<script src="DS_modern_tabs_1/components/bundle.js"></script>

<body class="mt1-root">
  <header class="mt1-header" data-hide-on-scroll>
    <div class="mt1-header__content mt1-container"><a class="mt1-header__logo logo" href="/">Case Files</a>
      <nav class="mt1-nav"><a class="mt1-nav__item" href="/about">About</a></nav></div>
  </header>
  <section class="mt1-hero"><div class="mt1-hero__inner">
    <h1 class="mt1-hero__title hero-title">American Modernism</h1>
    <p class="mt1-hero__desc par-1">A study of early twentieth-century American architects…</p>
  </div></section>
  <div class="mt1-stack" data-manual>
    <div class="mt1-stack__group"><div class="mt1-stack__inner">
      <div class="mt1-stack__cover" style="--cover-bg:var(--folder-blue)">…</div>
      <a class="mt1-stack__page" href="#frank-lloyd-wright" style="--page-bg:var(--folder-blue)">…</a>
    </div></div>
  </div>
  <script>
    ModernTabs1.auto();
    var stack = document.querySelector('.mt1-stack');
    ModernTabs1.stack(stack);
    ModernTabs1.homeIntro(document.querySelector('.mt1-hero'), stack);
  </script>
</body>
```

Components: Header, HeroBlock, Tag, FolderStack, CaseFolder, Sheet, Note, VideoCard, Scrapbook, Infobox, NextWidget, CloseButton, AboutPanel, Footer, WindRose, plus the Typography, Shapes and Motion references.

## How it was extracted

From the live site on 2026-12-04: its Nuxt stylesheets (every custom property, media step and fluid `clamp()`), computed styles at 1440 x 900 and other widths, and the site's own JavaScript chunks: the GSAP page-transition classes (folder-open, folder-close, folder-next / prev, page-turn, About open and close), the stack store that drives the hover tilt, the Draggable + Inertia settings, the overscroll and header logic, and the Lenis setup. Durations, start times, staggers and eases are copied from those timelines; GSAP's power eases are mapped to their exact cubic-bezier equivalents. The tab shoulder, chevron, paperclip and scale bar paths are copied verbatim. Fonts were inspected only, to choose the closest free stand-ins.

Not captured, so not included: the photographs, portraits and video stills (replaced by placeholder drawings), the drawn wordmark, the wind-rose drawings and signature (replaced by originals), the raster paper textures and torn-paper masks (replaced by an SVG grain and an SVG torn edge), the studio credit logo, and GSAP's Flip state morphs (the runtime animates the same start and end positions without Flip). Sample copy is generic; architects' names and birth facts are public.

## Fonts and licences

| Role | Source font | Licence | Ships with |
|---|---|---|---|
| Display (names, titles) | Founders Grotesk X-Condensed Bold | Klim Type Foundry, commercial | Sofia Sans Extra Condensed 800 (SIL OFL), the closest free match in width and weight |
| Serif (tabs, reading text) | Signifier Light | Klim Type Foundry, commercial | Fraunces 300 with its soft and wonky axes at 0 (SIL OFL) |
| Mono (labels, facts, UI) | IBM Plex Mono 400 / 700 | SIL OFL | IBM Plex Mono |

With a licence for the Klim faces: drop the files into `fonts/licensed/` (names in its README) and add `<link rel="stylesheet" href="DS_modern_tabs_1/fonts/licensed/licensed.css">` after `components/bundle.css`. The family stacks already list the Klim names first, and `licensed.css` resets the weight and axis variables the stand-ins need.
