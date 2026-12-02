# Motion

Shift-style motion is slow, heavy and precise: things rise out of masks, lines draw themselves, and nearly everything lands on an exponential settle that keeps moving long after it looks done.

- **Curves:** use the `easing` tokens. Each is the exact GSAP curve as CSS `linear()` (sampled, max error 0.004) with a `-bezier` fallback. `expo-out` is the signature (45 of 110 tweens); `expo-in-out` drives every clip-path mask; `power4` drives the menu; `ease-ui` (`ease-in-out`) is for hovers only.
- **Durations:** hovers 200 to 400ms. UI moves 450 to 800ms. Reveals 1600ms (`duration-1600` is THE reveal length). Hero masks and the insight image 2000ms.
- **Staggers:** chars 25ms, chars inside a rising line 20ms (lines then step 100ms), words 40ms, lines and hairlines 60ms, menu links 50ms, slider items 100ms.
- **Distances:** chars rise 45%, single-target lines 100%, multi-target lines 80%, soft titles 30%, dates 20%. Always paired with an opacity fade.
- **Masks, not slides:** big surfaces never translate in. They open with `clip-path: inset()` (downward for sheets, upward for the footer and loader curtain).
- **Scroll:** wheel input is smoothed (`smoothScroll`: lerp 0.115, wheel x 0.45, 1.1 on Windows). Reveals fire once at GSAP-style start points, usually `"center bottom"`; the contact field is scrubbed from `"top bottom"` to `"bottom bottom"`.
- **Ambient:** film grain at 24fps (`grain`), the binary readout re-randomising every 200ms, and status bars breathing on `sine-in-out`.
- **Runtime:** `components/bundle.js` (`window.ModernMinimal2`) implements every sequence with these tokens via the Web Animations API, and honours `prefers-reduced-motion` (all durations collapse to 1ms, grain freezes, smooth scroll is off).
