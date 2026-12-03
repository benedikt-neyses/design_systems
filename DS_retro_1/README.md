# DS_retro_1

A year-in-review system extracted from [angellist.com/2023](https://www.angellist.com/2023): deep teal-black ink, one bright accent per section (coral, lavender, lime) that the whole page fades to as you scroll, a grotesque with typewriter-slab I J i j l and a slashed zero, square brackets around every action, 2px outlines with 20px corners, and a field of dots the pointer pushes around.

Live reference (tokens, type specimen, every component running with its real motion): https://claude.ai/artifact/94Ht3zZny3DSx2Ci5bRTXp

## What's here

| Path | What |
|---|---|
| `tokens.css` | Every token as a CSS custom property, `@font-face` for the shipped fonts, and one class per type style (`.display-hero`, `.h1` … `.label`, `.odometer-text`) with the source's 420 and 960px steps. Load this first. |
| `tokens/tokens.json` | Tokens as lists with usage notes (the format the live reference reads). Sizes are px. |
| `tokens/tokens.dtcg.json` | The same tokens in W3C Design Tokens (DTCG) format, for Tokens Studio / Style Dictionary. Easings are `cubicBezier` arrays, springs are `stiffness / damping / mass`. |
| `fonts/` | Hanken Grotesk (variable), DM Mono, and **DS Retro Alt**, a small OFL derivative of Hanken that draws the slab I J i j l (generator in `fonts/src/`). Licences in `OFL.txt`. `fonts/licensed/` holds an optional `licensed.css` for the source's own face; the font files are git-ignored. |
| `components/bundle.css` | All component styles (`.r1-*`). Every line and fill is `currentColor` or `var(--active)`, so one variable recolours a section. |
| `components/bundle.js` | Framework-free motion runtime, `window.Retro1`: swipe reveals, fade-ups, scroll-linked section labels and hero parallax, header progress and active nav, section colour switching, the canvas dot field, odometers, quote carousel, spring-driven partnership discs, pointer-following rings, suite cards. Springs are integrated per frame with the source's stiffness and damping. |
| `components/index.d.ts` | Types for the runtime. |
| `components/<Name>/` | `README.md` usage rules and a `preview.html` you can open directly in a browser. |
| `assets/Icons/` | The UI glyphs: bracketed arrow and play, north-east arrow, bracket arms, slash, chevron. |
| `assets/Illustrations/` | Original redraws in the page's line language: horizon, rings, eyes. |
| `BRAND.md` | The brand book: voice, colour, type, layout, shape, motion, states, iconography. |

## Use it

```html
<link rel="stylesheet" href="DS_retro_1/tokens.css">
<link rel="stylesheet" href="DS_retro_1/components/bundle.css">
<script src="DS_retro_1/components/bundle.js"></script>

<body class="r1-root">
  <canvas class="r1-field" aria-hidden="true"></canvas>
  <div class="r1-field-fallback r1-dots"></div>
  <section id="data" class="r1-container r1-layer" data-section data-active-color="#9b99ff">
    <div class="r1-seclabel"><div class="r1-seclabel__row"><span class="r1-label">Part [02]</span><span class="r1-label">Data</span></div></div>
    <h2 class="h2 r1-lines"><span class="r1-swipe"><span class="r1-swipe__text">By the numbers</span></span></h2>
    <a class="r1-btn" href="#"><span class="r1-btn__face">Read more</span><span class="r1-btn__fill" aria-hidden="true"><span class="r1-btn__face">Read more</span></span></a>
  </section>
  <script>Retro1.auto();</script>
</body>
```

Components: Header, HeroBlock, SectionLabel, BracketButton, LinkRow, Odometer, StatCard, QuoteCarousel, CTACard (partnership discs and careers rings), SuiteCard, JoinUs, Footer, DotField, plus the Typography, Shapes, Illustrations and Motion references.

## How it was extracted

From the live page on 2026-12-03: its Next.js stylesheets (every Tailwind arbitrary value, custom property, keyframe and media query), computed styles at 1440 x 900, the page's own JavaScript module (Framer Motion variants, transitions, springs, `useScroll`/`useTransform` ranges, IntersectionObserver margins, and the canvas dot-field algorithm, read from source rather than measured), the inline SVGs, and the font files (inspected only). Curves, durations, delays, spring constants and lerp factors are copied verbatim; the five brand eases the motion module defines but this page does not use are kept as tokens.

Not captured, so not included: the Lottie stat animations and the Spline 3D hero scene (not redistributable; the stat cards and hero card take any SVG, and the odometer carries the motion), photography, the wordmark, and the social logos. Sample copy is generic.

## Fonts and licences

| Role | Source font | Licence | Ships with |
|---|---|---|---|
| Sans (text 400, headings 550) | AngelList Sans VF (in-house) | Proprietary, not sold | Hanken Grotesk (SIL OFL), the closest free match in proportion and terminals |
| Display alternates (`ss01`–`ss03`: slab I J i j l, alternate l and g) | AngelList Sans VF | Proprietary | DS Retro Alt (SIL OFL derivative of Hanken), I J i j l only |
| Label figures (`tnum`, slashed zero) | AngelList Sans VF | Proprietary | DM Mono digits (SIL OFL) as "DS Retro Digits" |
| Mono | DM Mono, Source Code Pro (loaded, barely used) | SIL OFL | DM Mono |

With the right to use AngelList's own files: drop them into `fonts/licensed/` (names in its README) and add `<link rel="stylesheet" href="DS_retro_1/fonts/licensed/licensed.css">` after `tokens.css`. The family stacks already list "AngelList" first, and `licensed.css` switches on the stylistic sets through `--feat-display` and `--feat-label`.
