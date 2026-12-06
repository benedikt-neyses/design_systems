# DS_playful_1

A playful, colour-blocked system extracted from [units.gr](https://units.gr/en/homepage/): a warm sand page tiled with flat, saturated cards with big soft corners, a fixed column of numbered colour tiles instead of a header, heavy inky titles over a plain grotesque, black pill buttons that flood with colour on hover, looping benefit marquees, pixel-art values, and a footer grid visitors can paint.

Live reference (tokens, type specimen, every component running with its real motion): https://claude.ai/artifact/7n4rHC73tbURH13yWKGqxk

## What's here

| Path | What |
|---|---|
| `tokens.css` | Every token as a CSS custom property, `@font-face` for the shipped fonts, the fluid sizes (vw against the source's 1920 design, with clamp floors), the under-1024 and under-550 steps, and one class per type style (`.display-hero`, `.title-1` … `.caption`). Load this first. |
| `tokens/tokens.json` | Tokens as lists with usage notes and contrast ratios (the format the live reference reads). Sizes are px at the 1440 reference width. |
| `tokens/tokens.dtcg.json` | The same tokens in W3C Design Tokens (DTCG) format, for Tokens Studio / Style Dictionary. Easings are `cubicBezier` arrays. |
| `fonts/` | Bricolage Grotesque and Figtree (variable, stand-ins for the source's commercial Bunch and Aeonik Pro). Licences in `OFL.txt`. `fonts/licensed/` holds an optional `licensed.css` for the source faces; the font files are git-ignored. |
| `components/bundle.css` | All component styles (`.p1-*`) plus colour helpers (`.p1-bg-*`). |
| `components/bundle.js` | Framework-free motion runtime, `window.Playful1`: the source's GSAP code replayed with the Web Animations API (colour-wave buttons, marquee loop, falling arrows, paint grid, scroll reveal, word scrub, mobile menu wipe, booking drawer, dropdown, newsletter submit, pinned horizontal gallery, page-change skeleton). |
| `components/index.d.ts` | Types for the runtime. |
| `components/<Name>/` | `README.md` usage rules and a `preview.html` you can open directly in a browser. |
| `assets/Icons/` | The ↗ arrow and bolt (the source's own paths), the falling arrow, diamond, globe, close, menu, check, and eight original amenity line icons. |
| `assets/Illustrations/` | Original stand-ins: four photo placeholders in the palette, the perspective tunnel, four pixel drawings. |
| `BRAND.md` | The brand book: voice, colour, type, layout, shape, motion, states, iconography. |

## Use it

```html
<link rel="stylesheet" href="DS_playful_1/tokens.css">
<link rel="stylesheet" href="DS_playful_1/components/bundle.css">
<script src="DS_playful_1/components/bundle.js"></script>

<body class="p1-root">
  <div class="p1-shell">
    <aside class="p1-sidebar">…wordmark, .p1-tile × 4, .p1-book, .p1-lang, .p1-social, burger…</aside>
    <main class="p1-shell__main">
      <section class="p1-hero">…</section>
      <div class="p1-row p1-row--2" data-reveal>
        <div class="p1-card" style="--card-bg:var(--yellow)">
          <div class="p1-card__top"><span class="p1-label">Locations</span></div>
          <div class="p1-card__middle"><h3 class="title-1">Where the day just works</h3><p class="p1-card__desc body">…</p></div>
        </div>
        <div class="p1-photo"><img src="…" alt=""></div>
      </div>
      <div class="p1-marquee"><div class="p1-marquee__track">…</div></div>
    </main>
  </div>
  <script>Playful1.auto();</script>
</body>
```

Components: Sidebar, NavTile, MobileMenu, Button (CTA + strip bar), Pill (label + tag), Card, HeroCard, Photo, Marquee, ArrowsHeader, FeatureList, Amenities, PixelIcon, ValueCard, Gallery, UnitsCard, Newsletter, Field, Drawer, Dialog, PaintGrid, Footer, plus the Typography, Shapes and Motion references and a whole Page.

## How it was extracted

From the live site on 2026-12-06: its theme stylesheet (every `.background-*` / `.color-*` class, every `f-*` type class with its `clamp()`, the 1023 / 549 media steps), computed styles at 1440 × 900 and on a 390px phone, and the theme's own `main.js`: the shape-overlay button class (three paths, three points, 0.3s per point, 0.2s random and per-layer delays, its five-colour palette), the marquee `horizontalLoop` (speed 1), the falling-arrow timeline, the footer box-grid generator (10 boxes on the short side, six seeded colours, click and drag painting), the `ScrollTrigger.batch` reveal, the word-opacity scrub, the menu clip-path wipe, the pinned modal theme, the dropdown, the newsletter arrow swap and the skeleton page transition. GSAP eases are mapped to cubic-bezier tokens; `expo.out` is the source's own CSS curve. The ↗ arrow and bolt paths are copied verbatim. Fonts were inspected only, to choose the closest free stand-ins.

Not captured, so not included: the photographs (replaced by flat placeholder drawings), the wordmark with its house-shaped full stop, the Lottie home icon, the 3D room gallery (replaced by a static tunnel drawing), the Mapbox map, the Instagram feed, the social icons, and the third-party amenity icons (redrawn). Sample brand ("flatmates.") and copy are invented.

## Fonts and licences

| Role | Source font | Licence | Ships with |
|---|---|---|---|
| Display (titles, marquee) | Bunch Bold / ExtraBold (Alfabet in the stack) | commercial | Bricolage Grotesque 800 / 700 at `opsz` 96 (SIL OFL): same ink traps and chunky friendliness, about 10% narrower |
| Text (reading, UI) | Aeonik Pro 400 / 700 | CoType Foundry, commercial | Figtree 400 / 700 (SIL OFL) |

With a licence: drop the files into `fonts/licensed/` (names in its README) and add `<link rel="stylesheet" href="DS_playful_1/fonts/licensed/licensed.css">` after `components/bundle.css`.
