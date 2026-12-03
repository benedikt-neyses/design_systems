DS_modern_1 is an architecture-software system: a sheet of warm paper divided by grey hairlines into cells, technical line drawings, one orange used sparingly, a bold uppercase grotesque for headings and an uppercase mono for everything technical. Pages read like a drawing set: frames with ruler ticks and corner plus marks, dashed construction lines, coordinates in brackets. Motion is precise rather than heavy: words rise out of their lines, hairlines draw themselves, buttons dissolve in pixels.

Extracted from heronaiapp.com (Webflow CSS and the page's inline style blocks, computed styles, GSAP tweens captured at run time, inline SVGs, the pixel sprite, the paper tile). Values are exact; the commercial sans is swapped for a free alternative named below.

## Content fundamentals

- **Two voices.** Headings are uppercase statements ("Your design tools do what you tell them, nothing more"). Body copy is plain sentence case in 72% ink. The mono, always uppercase, carries nav, buttons, labels, indices and tickers.
- **Brackets mean data.** Indices and coordinates sit in square brackets: `[01]`, `[0.246]`, `[Scroll to continue]`. Use them for numbering and meta, not decoration.
- **Plain and specific.** Short declarative sentences about the work ("Issues sit quietly in your model until you happen to spot them"). No exclamation marks, no emoji.
- **Findings read like a log.** "Violation #01" in orange mono, then one sentence of cause and one of fix.

## Colour

- The ground is always `paper` with the grain tile. There are no coloured sections.
- `primary` ink for headings (13.5:1), `tertiary` (ink at 72%, 5.7:1) for body, `secondary` and `granite` for links and captions.
- `brand` orange is the only loud colour and covers small areas: the primary button, the "Contact us" cell, markers, findings, active indices, focus. White on brand is 3.76:1, so only 14px+ mono labels go on it.
- `border` grey draws every line and the resting illustrations; at 1.9:1 it is never text, except as the starting colour of the scrubbed statement.
- Ink surfaces are small: card headers, the black offset bar, a filled button after hover.
- Photography is desaturated (`saturate(0)`). Colour never comes from images.

## Type

| Role | Source | Ships with | Used for |
|---|---|---|---|
| `sans` | BT Grotesk (commercial) | Geist (SIL OFL) | Headings at 600/700 uppercase, text at 500 sentence case. |
| `mono` | Geist Mono Medium | Geist Mono (the real face) | Nav, buttons, labels, indices, tickers, coordinates. Uppercase, no tracking. |

- Scale on the 1728 reference (rem = 10px): h1 56/1 700, h2 48, h3 40, h4 32, h5 28 at 600, h6 24/1.1 700; text 32/1.1, 24, 20/1.2, 18, 16/1.3, 14/1.4, 12/1.3 at 500; mono 14/1.1, 12/1.3, 10/1.3.
- Everything sans tracks -0.02em. Headings sit at line height 1 inside line masks trimmed by 0.2em.
- Tablet (max 991) and mobile (max 767) re-base the rem to 834 and 393 widths and step headings (h1 72 on tablet, 40 on mobile).

## Layout

- The page is inset 8px on every side; the header floats 8px from the top. Hero and framed sections fill `100dvh - 16px`.
- 12 columns with a 20px gap (4 columns, 16px on mobile). Everything is sized in the source rem, fluid with the viewport (`--u`).
- Cells are separated by shared 1px hairlines, never by gaps or cards. Padding inside framed cells is 32px; small cells 12px.
- Breakpoints (max-width): 991, 767, 479.

## Shape and depth

- Radius 0 everywhere. Only the cursor dot and status dots are round.
- Lines are 1px (`max(1px, .1rem)`). Dashed rules use the `1 3 10 3` rhythm on a 16px tile; illustrations use the same rhythm at 0.93 scale.
- Frames carry 12px corner plus marks and 9px ruler ticks.
- Depth is flat and hard: `shadow-soft` (6px offset, 6% black, no blur) for floating cards, `shadow-bar` (a solid black bar 8px below dark cards). No blur anywhere.
- Texture: the paper-grain tile everywhere; the corner-frame tile fills hovered cells.

## Motion

- Words rise out of line masks (0.8s power2.out, 20ms apart); blocks follow 0.1s apart; paragraphs fade up 32px (1s power3); images scale in from 1.3 (1.6s expo.out).
- Hairlines draw (1.2s linear), dashed rules grow (1.2s power1.out), frames fade (1s).
- Hover is either the pixel dissolve (580ms, 19 steps) or a slide fill (0.5s `ease-ui`), with labels rolling (0.48s `ease-roll`).
- Illustrations redraw on hover stroke by stroke (`ease-draw`) and their dashes flow.
- Loops (dashboard, network) run on one 5s cycle with open/smooth/close curves. Marquees run 30s.
- Reveals fire once at "45% of the element above the fold". Wheel scroll is smoothed (Lenis, lerp 0.1).
- `prefers-reduced-motion`: reveals jump to the end, loops stop, smooth scroll is off.

## States

- Pixel buttons: in with ink, out with the rest colour; outline variants dissolve back through `paper-exit`. Text turns white as the pixels start (0.15s circ.in).
- Nav cells: corner ticks travel in; current page is a 6px ink square.
- Inputs: hairline, `primary` on hover, `brand` on focus and error.
- Cards: illustration turns ink and redraws, an orange square appears, the name shifts 20px, the grid tile and plus marks come in.
- Accordion: index turns orange, plus becomes minus, panel opens with grid rows (0.4s).
- Focus: 1px brand outline, 2px offset (added; the source relies on hover).

## Iconography and illustration

- Icons are 1.25-1.5px line glyphs in `currentColor`: arrows, corner ticks, plus, hexagon badges, map badges (`assets/Icons/`). The x-mark, point marker and check stay brand orange.
- Illustration is isometric line art with dashed construction lines (`assets/Illustrations/`), plus a floor plan and an orange dashed network.
- The source's logo, outlined wordmark and photography are not included: leave a slot in the header and footer for your own mark.
