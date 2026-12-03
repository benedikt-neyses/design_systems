DS_retro_1 is a year-in-review system that looks like a terminal printout from a well-funded future: deep teal-black ink, one bright accent at a time, a grotesque with typewriter-slab letters, square brackets around every action and number, 2px outlines with soft 20px corners, and a field of dots behind everything that scatters when the pointer moves fast. As you scroll, the whole page changes accent per section, coral to lavender to lime and back, and even the dots step through the colours.

Extracted from angellist.com/2023 (Next.js stylesheets, computed styles, and the page's own Framer Motion and canvas code read from source). Values are exact; the in-house typeface is swapped for free stand-ins named below.

## Content fundamentals

- **Chapters, not pages.** Sections are numbered like a report: `Part [01]` with the section name opposite. The header lists the parts: Intro, Data, Releases, Community, Next.
- **Brackets mean "press" or "this".** Actions are a word between brackets (`[ Read more ↗ ]`); the active nav item gets `[ DATA ]`; the year in the hero is `[ 2023 ]`. Do not bracket ordinary text.
- **Numbers carry the story.** Big rolling figures with an uppercase caption ("6,017 / Startups funded in 2023"). Figures use tabular lining digits and a slashed zero.
- **Plain, confident sentences.** Headings in sentence case ("by the numbers"), body copy short and first-person plural ("We doubled down on…"). Quotes are set large with a hanging opening mark and a small uppercase attribution. No exclamation marks, no emoji.

## Colour

- The ground is always `ink` #001d21. There is no light mode.
- One accent is active at a time, held in `--active`, and everything (text, rules, outlines, icons, dots) is drawn in it: `coral` #fb8569 (intro, data, next), `lavender` #9b99ff (releases), `lime` #f4fcc0 (community).
- Contrast on ink: coral 7.2:1, lavender 7.0:1, lime 16.3:1, so all three work for body text. `muted` #68706f (3.5:1) is for disabled or fine print only.
- Hover fills invert: an accent panel with ink text (same ratios).
- Accent changes take 600ms on `ease-fill`; the dot canvas walks a 10-step ramp between the two accents.
- No gradients, no images used as colour, no second accent on screen.

## Type

| Role | Source | Ships with | Used for |
|---|---|---|---|
| `sans` | AngelList Sans VF (in-house) | Hanken Grotesk (SIL OFL) | Body 400, row titles and card heads 550. |
| `display` | AngelList Sans with `ss01 ss02 ss03` | DS Retro Alt + Hanken | Hero, headings, the Join CTA: typewriter-slab I J i j l at weight 550. |
| `label` | AngelList Sans with `tnum lnum ss01` | DS Retro Digits (DM Mono figures) + DS Retro Alt + Hanken | Uppercase labels, buttons, nav, figures and odometers (slashed zero). |
| `mono` | DM Mono | DM Mono | Code and data only. |

- Scale: hero `clamp(5rem, 1rem + 15.5vw, 15.5rem)` at .84em; h1 `min(100px, 6.95vw)`; h2 45 → 64; h3 28 → 45; h4 20 → 28; body 16 → 20 at 1.25em; label 14/16 with +0.08em; big label 32/30; button 17; odometer `min(360px, 26.4vw)`.
- Headings use 550 (a variable instance), never bold. Display tracking −0.002em, figures −0.03em, labels +0.08em uppercase.
- Breakpoints: 420 (hero grows), 640, 960 (most type steps), 1280, 1440, 1680.

## Layout

- Container max 1536px with gutters 20 / 36 / 40 / 48 (phone / 640 / 960 / 1440).
- A fixed 48px header over everything; sections are ink blocks (`.r1-layer`) stacked on the fixed dot canvas, with gaps between them where the dots show through.
- Each section opens with a 2px rule and its label row, then a large title and an indented body (84px from 640). On 640+ intros sit beside a sticky card in two columns.
- Lists are full-width rows between 2px rules; cards sit in a 1 or 3 column grid (gap 12 → 32).
- The end of the page is a giant bracketed "Join us" at 24vw.

## Shape and depth

- One pen: 2px `currentColor`. 1px only in the footer.
- Cards: 2px outline, 20px radius, ink fill. Circles for dots, discs and rings. Square brackets (36 × 10px arms) around actions.
- Slashes as dividers: 30 degrees in the header crumb, 36 degrees in the hero card.
- Completely flat: no shadows, no blur, no gradients. Depth comes from ink layers covering the dot field.

## Motion

- Display lines swipe in: an accent bar sweeps up through the line as the text unclips (800ms `cubic-bezier(.77,0,.18,1)`, second line 250ms late).
- Blocks fade up 60px (250ms `cubic-bezier(.3,.03,.3,.97)`, opacity 300ms ease-out, 100ms late), triggered 50px before the bottom of the viewport, once.
- Section labels lift 50px on a stiff spring (1000/100) as their section reaches the top; the hero title drifts up half as fast as the scroll.
- Figures roll like an odometer (2000ms `cubic-bezier(.42,.08,.04,1)` after 300ms); the right-hand digits spin more laps.
- Quotes brighten character by character (0.2 → 1, 300ms, 20ms apart) and rotate every 5s with a linear progress bar.
- Playful toys answer the pointer: dots pushed by pointer speed, partnership discs whose lids spring open (500/25) and settle shut (550/46.9), rings that lean toward the pointer (lerp 0.15).
- `prefers-reduced-motion`: swipes, odometers and quotes show their end state, springs snap, the dots stay still.

## States

- Hover on actions (buttons, rows, Join): an accent panel opens from the middle line outward (240ms `cubic-bezier(.55,.045,.37,.96)`), text turns ink. Going out, opacity waits 120ms so the panel collapses cleanly.
- The header pill is the inverse: filled at rest, the fill collapses on hover.
- Nav: brackets fade in on hover (240ms) and stay on the current section.
- Suite cards fill with the accent (260ms) and open a description (300ms).
- Focus: a 2px `currentColor` outline, 3px offset. Selection: accent background, ink text.

## Iconography

- Few, geometric, 2px: a north-east arrow, a play triangle, a chevron, each usually inside square brackets (`bracket-arrow.svg`, `bracket-play.svg`).
- Illustrations are line drawings with dotted fills (horizon, rings, discs) in the accent colour, never photographic.
- Logos and social marks go inside the same 38px brackets; none ship with the system.
