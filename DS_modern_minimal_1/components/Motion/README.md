# Motion

How things move: a near-instant start and a very long settle on almost every transition, plus scroll-linked blur.

- **Curves:** use the `easing` tokens; never `ease` or `ease-in-out` (except the burger). Most are expo-outs shaped like `cubic-bezier(0.05, 0, 0.05, 1)`; `ease-wipe`, `ease-lockup` and `ease-roll` hold back first and then snap.
- **Durations:** opacity and colour are linear, 100 to 300ms. Movement runs 500 to 1100ms; the hero bento 1600ms.
- **Staggers:** `stagger-col` 30ms for columns and words, `stagger-line` 100ms for headline lines.
- **Scroll:** smooth scroll with Lenis (`lenisOptions`: lerp 0.2, wheelMultiplier 0.5, no smooth touch). Headings and quotes un-blur with scroll progress (`scrub` presets); data and footer parallax.
- **Runtime:** `components/bundle.js` (`window.ModernMinimal`) implements every scripted sequence with these tokens. It honours `prefers-reduced-motion`.
