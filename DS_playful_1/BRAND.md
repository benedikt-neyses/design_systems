DS_playful_1 is a student-housing brand built like a box of building blocks. Every page is a grid of flat, fully saturated colour cards with big soft corners on a warm sand ground, held together by one gutter and black ink. A fixed column of numbered colour tiles stands in for a header. Titles are heavy and inky, everything you read is a plain grotesque, and the page plays back: buttons flood with colour, benefits loop past in marquees, arrows keep falling, and the footer is a grid visitors can paint.

Extracted from units.gr (its theme stylesheet, computed styles, and the GSAP code in its own JavaScript). Values are exact; the commercial typefaces are swapped for free stand-ins named below.

## Content fundamentals

- **Short, warm, direct.** Titles are one idea in two lines at most, sentence case, often with a full stop: "Where the day just works", "A shared way of living", "Home, but louder." Body copy is one short paragraph per card, second person ("you"), present tense.
- **Benefits as nouns.** Lists and marquees are noun phrases, not sentences: "24/7 security", "Own kitchen & bathroom", "Repairs within a day". No full stops in lists.
- **One bold line labels.** A card can carry one bold subtitle ("Your rent covers everything") between title and paragraph. Bold is never used inside a paragraph.
- **Upbeat, not loud.** Exclamation marks only in state tags ("Move-in ready!") and the consent title. No emoji in UI copy.
- **Bilingual-ready.** The source runs in Greek and English; the language switch is a tile, labelled in the other language ("Ελληνικά"). The stand-in fonts cover Latin only; set Greek in a face with Greek glyphs.

## Colour

- The ground is `sand` #f4e9e1; all text and lines are `black` (17.6:1 on sand). There is no dark mode: black appears as solid blocks (CTAs, strip bar, tiles, dialog) with `white` text.
- Card colours at full strength, each with black text: `blue` #0072e3 (4.5:1), `yellow` #ffb200 (11.6:1), `yellow-light` #ffdb08, `orange` #ff6100, `orange-light` #ff8e0a, `coral` #ff5c38, `red` #ea3737 (5.1:1), `green` #00aa3c, `green-light` #1be349, `purple` #ab54f7, `lilac` #c79dfc. Contrast for each is in `tokens/tokens.json`.
- **Never two neighbours alike.** Adjacent cards, tiles and bands always differ in colour; the outlined sand card is the rest between loud ones.
- **Fixed meanings.** Nav tiles run `blue`, `yellow`, `orange`, `green` in order. `purple` is booking and only booking. Value cards are `blue`. Tags: `sand` = later, `coral` = now.
- **Decorative pairs.** The marquees set `yellow` on `red` (2.3:1) and `green-light` on `blue` (2.7:1): the source's own pairs, below AA. Keep them to short repeated words and never the only place information lives.
- No gradients, no transparency except the 50% scrim and the 30% muted grey for disabled and placeholder text.

## Type

| Role | Source | Ships with | Used for |
|---|---|---|---|
| `display` | Bunch Bold 850 / ExtraBold 800 (Alfabet in the stack) | Bricolage Grotesque 800 / 700, `opsz` 96 (SIL OFL) | Hero, card titles, value titles, marquee words, wordmark slot |
| `text` | Aeonik Pro 400 / 700 (CoType) | Figtree 400 / 700 (SIL OFL) | Lead, paragraphs, lists, labels, tiles, buttons |

- Sizes are fluid against a 1920 design (`value / 1920 × 100vw`) with clamp floors, so the page scales as one picture between 1024 and 1920: hero 72, title-1 33, title-2 25.5, title-3 22, lead 24, body 15, list 16/1.8, label 14, nav 12 at 1440. Under 1024 fixed sizes take over.
- Display is tight (line height 1), never uppercase, never tracked out. Bricolage is about 10% narrower than Bunch: titles break later than in the source.

## Layout

- A fixed 122px sidebar at 20px from the left, 25px from the main column; 30px top, 20px right page margins.
- The main column is a stack of rows separated by `gutter` (22.5px at 1440, 1.5625vw): a full-height hero, two-up rows (40 / 60), the Units row (42 / 58), three-up rows, marquees and bands between them.
- Cards push their content to the bottom: label top-left, title and paragraph at the bottom, empty colour in between. The empty middle is the point.
- Under 1024: the sidebar becomes a top bar, every row stacks, the gutter drops to 15px and the card radius to 25px (20px under 550).

## Shape

- `radius-card` 37.5px (2.604vw) on everything big, pills included. `radius-tile` 10px on the sidebar tiles. `radius-band` 20px on the arrows band, dialog and square submit. `radius-pill` on outlined labels.
- No shadows anywhere. Outlines are 1px black: labels, the outlined card, form fields, footer pills, list rules, the paint grid.
- Illustration is pixel art on a hairline grid (PixelIcon) and line drawings with flat colour panels (the tunnel). Icons are 1.5px line icons.

## Motion

- Hovers: 700ms `ease-expo-out` (cubic-bezier(.19,1,.22,1)): tile ink turns white and the arrow turns 45°, labels and pills fill black, the CTA arrow nudges 3px up-right in 400ms.
- The CTA colour wave: three layers rise through the button with a wobbly three-point edge (0.3s a point, random delay up to 0.2s, 0.2s between layers, power2.inOut); the last colour stays; on leave they drain upwards.
- Marquees run at 100px/s; ArrowsHeader arrows drop in (1s expo.out), stretch and fall out (1s expo.in), 0.1s apart, forever.
- Scroll reveals rise 40px and fade over 1.6s expo.out. The mobile menu wipes down (1s power2.inOut) with tiles 70ms apart; the booking drawer slides in from the right (0.8s) and out (1s). Page changes play a curtain of colour blocks rising 200px with a small overshoot.
- Everything respects reduced motion.

## States

- Hover: see Motion. Focus: a 2px black outline 3px out (white on black grounds), and the CTA wave also plays on keyboard focus.
- Current page: the nav tile loses its fill and keeps a black outline.
- Disabled / sold out: `muted` fill, white label, no wave.
- Errors: a red line under the newsletter field and a 2px red inset; form fields fill white on focus.
- Success: the newsletter arrow flies out up-right and a check rises in, then they swap back after 4s.

## Iconography

- 1.5px line icons for amenities, filled glyphs for UI (the ↗ arrow, bolt, diamond), white on black tiles. The ↗ arrow is the brand's "go": on every tile, CTA, strip bar and the newsletter submit.
- No logo ships. The `.p1-wordmark` slot sets a name in the display face with a square full stop in a brand colour; replace it with your mark.
