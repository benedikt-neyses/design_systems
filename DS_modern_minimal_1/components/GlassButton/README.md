# GlassButton

Frosted controls that float over blue or paper: the pill (`.mm-glass-pill`), the square menu button (`.mm-menu-btn`) and outlined bento buttons (`.mm-bento-btn`).

- **Pill:** 40px tall, `radius-140`, 21px sides, `glass` + `blur-glass`, label style `button` (16/15, wght 580 at wdth 75, uppercase). Hover: `white` fill, `hover-ink` label, instant.
- **Menu button:** 58 x 40px, `radius-4`, 19px sides, same glass; holds `.mm-burger`, which morphs to a cross in `duration-1000` on `ease-burger` when `.is-open` is set (the source uses a 50 x 70 Lottie with two strokes, shipped in `assets/Motion/burger-lottie.json`).
- **Light variants** (`--light`) on paper: `glass-dark` + `blur-glass-light`; hover inverts.
- **Bento buttons** live inside footer bento rows on ink or blue: 1px `stroke-on-blue` outline, `radius-9` (or `--round` for `radius-90`), `hover-on-blue` fill on hover. `--mono` uses Space Mono 9px; `--sans` uses the display face at 1.2vw, wght 560.
- One pill per bar. Labels are uppercase verbs or nouns, never sentences.
