DS_modern_minimal_1 is an editorial report system: saturated blue sheets, condensed uppercase headlines, a serif for numbers and quotes, mono for labels, and a bento grid of outlined cells whose corners never match. Everything is sized in vw against a 1440px canvas, so a page scales as one picture. Motion starts almost instantly and settles for a long time.

Extracted from arttechreport.com (computed styles, the Webflow stylesheet, IX2 interaction data, Lottie files and font files). Values are exact; where the source fails a contrast check the token note says so.

## Content fundamentals

- **Headlines are short, uppercase noun phrases** in two lines: "THE WEIGHT / OF COMMUNITIES", "LIFE AFTER / THE HYPE". Break where the phrase breaks, never mid-word.
- **Lead with the number.** Sub-headlines state a finding with its figure first: "83% AGREE THAT…", "1/3 OF COLLECTORS…". Copy under them explains the method in plain sentences.
- **Index everything.** Chapters get two-digit numerals (`01`–`09`); quotes get bracketed mono indices (`[ 01 ]`); menu links say `[ EXPLORE ]`. Brackets have a space inside.
- **Quotes** are real voices, in curly quotes, set in the serif, centred.
- **Mono is for metadata only:** section names, years, edition, captions, legal. Always uppercase.
- No emoji, no exclamation marks, no title case. Sentence case only in running copy.

## Colour

- `paper` is the page. `blue` is the brand: hero, introduction and methodology sheets, the closing CTA. Put `white` text on blue, never `ink`.
- `ink` sets headlines on paper and grounds the footer; `night` grounds the fullscreen menu.
- The three chapter accents, `turquoise`/`mint`, `coral` and `lilac`, rotate by chapter (1, 4, 7 / 2, 5, 8 / 3, 6, 9). They fill tiles on hover and number tags, and pick the chart ramp (`viz-mint-*`, `viz-coral-*`, `viz-violet-*`). Text on any accent is `ink`.
- `yellow` with `plum` text and `rose` with `salmon` text appear only as menu-row hover states.
- Glass layers are translucent whites on blue (`glass`, `stroke-on-blue`, `fill-on-blue`, `hover-on-blue`) and translucent blacks on paper (`glass-dark`, `tile`, `panel`). Never use an opaque grey for a fill.
- Contrast: `copy-grey` (3.2:1) and `sub-ink` (about 2.9:1) on paper are the source's own and below 4.5:1. Keep them for faithful reproduction; for an accessible variant use `body-ink` at 60% or `#6b6b6b`.

## Type

Four roles, all free (SIL Open Font License), shipped as files in `fonts/`:

| Role | Family | Used for |
|---|---|---|
| `display` | Instrument Sans Condensed (Instrument Sans at wdth 75, instanced from the source's variable file with its stylistic sets) | Every headline, button, field and menu row; uppercase |
| `text` | Instrument Sans Text (wdth 98) | Running copy, wght 400 |
| `var` | Instrument Sans, full variable (wdth 75–100, wght 400–700) | Components, which set `font-variation-settings` exactly as the source ("wght" 680, "wdth" 75…) |
| `serif` | Instrument Serif | Numerals, quotes, credit names, the middle lockup word |
| `mono` | Space Mono | Labels, indices, meta |

- Turn on `font-feature-settings: "ss03", "ss04", "ss05"` on the body; the source does, and it changes several Instrument Sans glyphs.
- Sizes are vw: `display-xl` 9vw, `heading-xl` 5.8vw, `menu-item` 5.5vw, `lockup` 4.8vw, `heading-l` 4vw, `quote` 3.3vw, `cta` 2.4vw, `heading-s` 1.8vw, `lead` 1.6vw, `body-s` 1.05vw, `copy` 0.98vw. The `fluid` tokens hold these; the type styles show their px at 1440. Line heights run tighter than the size on display (4.4vw on 5.8vw).
- Track condensed headlines negative (-0.09rem; -0.04em on `display-xl`); never track the serif positive.
- Mono stays fixed in px (9 to 13px) at every width.
- Free alternatives if a family can't load: display → Archivo (wdth 75) or Barlow Condensed; serif → Newsreader Display; mono → IBM Plex Mono. No commercial fonts are needed. (The source stylesheet also declares Mattone 150 for other pages; it is not part of this system.)

## Spacing and layout

- The whole page is a bento: every gap between cells, rows and stacked sections is `space-gap` (6px).
- Page margins: `space-page` 30px desktop, `space-page-md` 18px under 991px, `space-page-sm` 14px under 479px. Breakpoints are `bp-tablet`, `bp-landscape`, `bp-phone` (max-width).
- Section rhythm is fluid: `vw-section-y` 11vw padding in sheets, `vw-spacer-l` 17vw and `vw-spacer-m` 10.4vw between chapters, `vw-quote-y` 7vw around quotes.
- Chapters alternate: text column + `DataPanel` (41vw), then mirrored.
- Blue sheets have only their bottom corners rounded and overlap the next section (`z-section`), so content slides out from under them.

## Shape, borders, depth

- **Mixed radii are the identity.** Neighbouring cells never share a radius: pair a near-square (`radius-9`–`radius-27`) with a pill (`radius-80`–`radius-320`). Buttons and tags are `radius-4`; cards `radius-12`; data panels `radius-16`.
- Borders are 1px and translucent (`stroke-on-blue`, `glass-dark`, `glass`). There are no shadows anywhere.
- Depth comes from `backdrop-filter`: `blur-glass` (9px) on chips and buttons over blue, `blur-glass-light` (6px) on paper, `blur-glass-chip` (4px) on hero chips.
- Pills morph: interactive pill cells relax to `radius-12` on hover (`ease-morph`, 400ms).

## Imagery and data

- No photography. Charts are the imagery: flat bars, dot grids and rings in one chapter ramp, labels in Space Mono, values in the serif, on a white card inside a `panel`.
- Charts animate once on entry (Lottie, `duration-2000`) or scrub with scroll.

## Motion

- Use the `easing` tokens. Most are extreme expo-outs (`ease-reveal`, `ease-tile-in`, `ease-cta`: a jump then a long settle); `ease-wipe` and `ease-lockup` hold back and then snap.
- Opacity and colour are linear and short (`duration-100`–`duration-300`); movement is long (`duration-500`–`duration-1100`); the hero bento takes `duration-1600`.
- Headlines rise line by line from `translateY(160%) rotate(-2deg)` (`stagger-line`). Menu columns and rolling words step by `stagger-col` (30ms).
- Display headings and quotes un-blur as they scroll in (`blur-headline`, `blur-quote`). Scrolling is smoothed with Lenis (`scroll-lerp` 0.2, `scroll-wheel` 0.5, native touch).
- Hover states that the source sets in CSS without a transition (glass button fills) stay instant.
- `components/bundle.js` (`window.ModernMinimal`) runs every scripted sequence and respects `prefers-reduced-motion`.

## States

- Hover on glass buttons: `white` fill with `hover-ink` label, instant. On paper buttons: invert.
- Hover on tiles: accent fill plus title and arrow motion. Hover on menu rows: coloured fill plus word roll.
- Field: border `glass-dark` → `field-hover` → `field-focus`. No focus glow.
- Focus ring (added; the source has none): 2px solid `blue` offset 2px on paper, `white` on blue and night.

## Iconography

- Two stroke icons from the source, in `assets/Icons/`: `arrow-down.svg` (1.3px stroke, 19 x 18) inside chapter tiles and `download-simple.svg` (1.25px stroke, 20 x 20) inside the CTA. Previews inline them with `currentColor`.
- The burger is a two-line Lottie (`assets/Motion/burger-lottie.json`) that morphs to a cross; `.mm-burger` reproduces it in CSS.
- No icon font, no emoji. Glyphs like `©`, `+`, `—` are typed in the text face.
- No logo ships with this system: set identity with the `ChipLockup`.
