# ChipLockup

A three-word title set as frosted chips: rectangle, pill, rectangle, sans, serif, sans. It is the system's signature and replaces a logo.

- **Markup:** `.mm-lockup` > three `.mm-chip` (`--a` 17vw, `--pill` 12vw, `--b` 25vw, all 7vw tall) each holding `.mm-chip__sans` or `.mm-chip__serif`. The consumer provides the three words; keep the middle word short (one syllable) and set it in the serif.
- **Large** sits centred on `blue` with `glass` fill and `blur-glass-chip`; chip radii are 0.8vw / 20vw / 0.7vw.
- **Small** (`.mm-lockup--small`) goes in the navbar: 40px tall, `radius-chip` corners, 1.4px gaps, type `lockup-small` and `lockup-serif` at 21px. Add `.mm-lockup--light` on paper: `glass-dark` chips with `ink` words.
- **Motion:** `ModernMinimal.lockupIntro(el)` plays the page-load sequence. Chips fade in narrow (12vw) at 300 / 500 / 700ms, widen at 1000ms over 1100ms on `ease-lockup`, then the words fade in at 1700ms on `ease-fade-late` and un-blur from 5px over 1000ms.
- Don't put more than three chips in a lockup, or use it twice in one viewport.
