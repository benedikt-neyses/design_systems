# DS_modern_minimal_1

An editorial report system extracted from [arttechreport.com](https://www.arttechreport.com/): saturated blue sheets, condensed uppercase headlines, a serif for numbers and quotes, mono labels, a 6px bento grid with deliberately mismatched corners, and expo-out motion with scroll-linked blur.

Live reference (tokens, type specimens, every component running with its real motion): https://claude.ai/artifact/MV8b1ppyCeLAwmx3pmEkqo

## What's here

| Path | What |
|---|---|
| `tokens.css` | Every token as a CSS custom property, `@font-face` for all fonts, and one class per type style. Load this first. |
| `tokens/tokens.json` | Tokens as lists with usage notes (the format the live reference reads). |
| `tokens/tokens.dtcg.json` | The same tokens in W3C Design Tokens (DTCG) format, for Tokens Studio / Style Dictionary. Easings are `cubicBezier` arrays. |
| `fonts/` | WOFF2 files. Instrument Sans is instanced from the source's own variable file (stylistic sets kept): condensed (wdth 75), text (wdth 98) and the full variable face (wdth 75–100). Instrument Serif and Space Mono from Google Fonts. All SIL OFL. |
| `components/bundle.css` | All component styles (`.mm-*`), fluid in vw like the source, with its breakpoints (991 / 767 / 479px). |
| `components/bundle.js` | Framework-free motion runtime, `window.ModernMinimal`: line reveals, lockup intro, bento intro and pointer tracking, scroll scrubbing presets, fullscreen menu, Lenis options. Reads timings from the tokens. |
| `components/index.d.ts` | Types for the runtime. |
| `components/<Name>/` | `README.md` usage rules and a `preview.html` you can open directly in a browser. |
| `assets/` | The two source icons and the burger Lottie. |
| `BRAND.md` | The brand book: voice, colour, type, spacing, shape, motion, states, iconography. |

## Use it

```html
<link rel="stylesheet" href="DS_modern_minimal_1/tokens.css">
<link rel="stylesheet" href="DS_modern_minimal_1/components/bundle.css">
<script src="DS_modern_minimal_1/components/bundle.js"></script>

<body class="mm-root">
  <div class="mm-chapter" id="h">
    <div class="mm-chapter__line"><span class="mm-tag mm-reveal-line">01</span><span class="mm-heading-xl mm-reveal-line">Digital art</span></div>
    <div class="mm-chapter__line"><span class="mm-heading-xl mm-reveal-line">joins the canon</span></div>
  </div>
  <script>ModernMinimal.revealLines(document.getElementById('h'));</script>
</body>
```

Components: ChipLockup, Navbar, GlassButton, BentoGrid, ChapterTile, ChapterHeading, SectionHeading, Quote, DataPanel, MorphCell, SplitCTA, EmailField, FullscreenMenu, Footer, plus the Motion reference.

## How it was extracted

From the live site on 2026-12-02: the published Webflow stylesheet (rules filtered to classes used on the home page), computed styles of all 2,466 rendered elements at 1440px, hover and menu states captured in a headless browser, the Webflow IX2 interaction data (every easing, duration and delay), the Lottie chart files (data-viz ramps) and the uploaded font files. Values are kept exact, including two source text colours that fall below WCAG 4.5:1; their usage notes say so.

## Fonts and licences

| Font | Licence | Free alternative if needed |
|---|---|---|
| Instrument Sans (variable, wdth + wght) | SIL OFL 1.1 | Archivo (wdth 75) or Barlow Condensed for display |
| Instrument Serif | SIL OFL 1.1 | Newsreader Display |
| Space Mono | SIL OFL 1.1 | IBM Plex Mono |

No commercial fonts are used on the source home page. Its shared stylesheet also declares Mattone 150 for other pages; that face is not part of this system.
