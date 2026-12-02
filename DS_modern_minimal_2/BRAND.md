DS_modern_minimal_2 is a defence-tech system: signal orange against near-black ink and concrete grey, one weight of tight grotesque at enormous sizes, an uppercase mono for everything technical, hairline grids, line-drawn illustrations and film grain. Pages read like an instrument panel that has been art-directed. Motion is slow and heavy: surfaces open out of masks, lines draw themselves, text rises in, and everything settles on long exponential curves.

Extracted from shift5.io (stylesheets, computed styles, the GSAP bundle, the shader and grain sources, the SVG sprite). Values are exact; the source's commercial fonts are swapped for free alternatives named below.

## Content fundamentals

- **Two voices.** The sans says one big thing in sentence case ("Ready to put your Op/Data to work?"). The mono, always uppercase, carries everything else: descriptions, dates, labels, buttons, lists, legal.
- **The slash is a device.** Compound terms are written with a slash, `Op/`, `Op/Data`, and at display size the slash is the mono glyph (or the drawn kink, `.mm2-slash`). Use it once per view.
- **Number lists.** Status rows and steps are indexed `01.`, `02.` in mono. Counts sit as superscripts next to menu links.
- **Plain, operational sentences.** Short, declarative, no hype words, no exclamation marks, no emoji. Questions are allowed in calls to action.
- **Brackets mean input.** Large parentheses frame the one field that matters (email). Don't use them as decoration elsewhere.

## Colour

- Three grounds carry every page: `orange` (the hero sheet, the Explore tile, the contact section, the footer ground), `ink` (status, insights feature, footer block, modal, menu) and `concrete` (the page, cards, lists).
- Text on orange is `ink` (5.22:1). Text on concrete is `ink` (8.3:1). Text on ink is `concrete` or `orange` (5.22:1); `steel` works for secondary text on ink (4.78:1).
- `steel` is for hairlines on concrete and secondary text; `graphite` for hairlines on ink only. Graphite text on ink is 1.93:1, never use it for words.
- `panel` (#2c2c2c) is a raised surface on ink. `cream` appears only in the article body. `white` is reserved for grain pixels; `black` for the loader ground.
- Overlays: `scrim` (ink at 60%) behind the menu, `orange-veil` (orange at 50%) over imagery.
- Imagery is black and white. Colour comes from the grounds, never from photos.

## Type

| Role | Family on the source | Ships with | Used for |
|---|---|---|---|
| `sans` | NON Sans Medium (commercial) | Inter Tight 500 | Every heading, title and lead line. One weight only. |
| `mono` | Aux Mono (commercial) | Azeret Mono 400 | Descriptions, dates, labels, buttons, lists, binary readouts. Uppercase. |
| `serif` | PP Editorial New Light (commercial) | Newsreader 300, opsz 72 | Article pull quotes only. Uppercase. |

- Sizes follow the source scale at 1440: `display-xxl` 240, `display-xl` 200 (hero), `display-l` 160, `heading-xl` 80 (contact), `heading-l` 48 (menu), `heading-m` 40 (section titles), `lead` 24 (the workhorse), `body` 16, `mono` 12/1.33, `mono-s` 11/1.45.
- Display and headings are fluid in vw from 750px and jump to phone sizes below; text and mono stay fixed in px.
- Track display tight (-0.02em) with line height at or under 1 (0.92 on `display-xxl`). Mono tracks -0.02em, uppercase.
- Never bold. The whole system is one sans weight; hierarchy comes from size and voice (sans vs mono).

## Layout

- 36 columns at 1440 with no gutter (9 columns with a 15px margin on phones). Everything is sized in the source rem: 10px at 1440, scaling with the viewport. Toggle the grid with Cmd/Ctrl+G.
- Fixed widths in columns: aside 36rem (9 cols), card 48rem, panel 72rem (half the page), menu 54rem, form 68rem, modal 88rem.
- Sections are flush; nothing floats on a margin. Separation comes from ground colour changes and 1px hairlines, not from space.
- Breakpoints (min-width): `bp-tablet` 750, `bp-laptop` 1025, `bp-desktop` 1280, `bp-wide` 1440.

## Shape and depth

- Hard rectangles for page surfaces: sheets, sections, cells and tiles have no radius.
- Round things are interactive: buttons are 48px pills (`radius-pill`, 24px) or circles; floating panels (menu, footer block, modal, success box) and images are `radius-8`; inputs inside the modal `radius-4`; `radius-16` only tops the filter drop-down.
- Hairlines (1px, `steel` on concrete, `graphite` on ink, `ink` on orange) draw every grid. There are no shadows and no blurs.
- Texture is film grain over everything (`grain`, 24fps, 8% opacity) and the Perlin field behind the contact section.

## Motion

- Curves are the `easing` tokens, exact GSAP: `expo-out` for almost every reveal, `expo-in-out` for masks, `power4` for the menu, `power2-out` for the slider, `ease-ui` for hovers. The site default (`ease-default`) winds up slowly, surges, then settles.
- Durations: hovers 200 to 400ms; UI moves 450 to 800ms; reveals 1600ms; hero masks and the feature image 2000ms.
- Text rises: chars 45% (25ms apart), lines 100% or 80% (60/40ms apart), always with opacity.
- Surfaces never slide in: they open with clip-path (down for sheets, up for the footer and loader curtain). Hairlines draw from 0 (60ms apart).
- The page scrolls on a smoothed wheel (lerp 0.115). Reveals fire once, mostly at `"center bottom"`. The contact field calms as it scrolls into place.
- `prefers-reduced-motion`: every tween jumps to its end, grain freezes, smooth scroll is off.

## States

- Pills: rest outline or fill, hover inverts (fill to transparent and back) in 200ms. Disabled at 50% opacity. No press state.
- Circle controls scale to 1.08 in 300ms.
- Cards fill `orange` on hover (200ms); insight cells turn `ink` with `concrete` text (400ms).
- Fields: no box, a 1px rule that draws from the left; the one hero email sits inside large parentheses. Required stars are `orange`. Placeholders on ink are `graphite` (1.9:1, the source's); use `steel` for an accessible variant.
- Focus (added; the source has none): 2px outline in the current text colour, 3px offset.

## Iconography and illustration

- UI icons are filled 16px glyphs from the source: arrows, close, play, select, and the parenthesis brackets (`assets/Icons/`, `currentColor`).
- The Explore arrow is three 20-unit strokes that draw on entry.
- Illustration is line art: 35 symbols from the source sprite (`assets/Illustrations/`), drawn in one colour at 1px-equivalent strokes, used one per card and cycled in the loader. Never fill them, never colour them more than one colour.
- No logo ships with this system: leave a slot in the header and footer for your own mark.
