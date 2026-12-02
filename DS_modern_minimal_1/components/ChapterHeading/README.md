# ChapterHeading

A two-line condensed headline with a coloured number tag, followed by a sub-headline and grey copy.

- **Markup:** `.mm-chapter` > two `.mm-chapter__line`; the first holds `.mm-tag` + `.mm-heading-xl`. Add `.mm-reveal-line` to every tag and line to animate.
- **Type:** `heading-xl` (5.8vw / 4.4vw, wght 680, -0.09rem, uppercase) in `ink`; tag numeral `numeral-tag` (Instrument Serif, 2vw) on `mint`, `coral` or `lilac`, `radius-4`, 3vw side padding. Lines overlap tightly (row gap 0.5vw).
- **Below it:** `heading-s` (1.8vw, wght 650) then `copy` in `copy-grey`, column gap 3vw, copy column padded so lines stay about 50 characters.
- **Motion:** `revealLines(el)` lifts each line from `translateY(160%) rotate(-2deg)` to rest in `duration-800` on `ease-reveal`, `stagger-line` (100ms) apart, once on entry. Lines clip inside their row (`overflow: hidden`).
- Use one tag colour per chapter, cycling mint, coral, lilac in chapter order.
