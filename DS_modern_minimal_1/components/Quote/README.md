# Quote

A centred pull quote with a bracketed mono index.

- **Markup:** `figure.mm-quote` > `.mm-quote__nb` (`[ 01 ]`, Space Mono 11px / 28px) + `blockquote.mm-quote__copy` (`quote`: Instrument Serif 3.3vw / 3.8vw, -0.02em, centred, `body-ink`). Use real typographic quotes “ ”.
- **Width by length:** padding 7vw top/bottom and 15vw sides; `--l` (12vw) for long quotes, `--xs` (22vw) for one-liners. Lines balance.
- **Motion:** `scrub(el, presets.quote)`: enters blurred 8px at 0.4 opacity and is sharp by 32% scroll progress.
- One quote between chapters, numbered in chapter order.
