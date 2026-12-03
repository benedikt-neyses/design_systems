# Typography

One grotesque does everything; what makes it read "retro" is a handful of typewriter letters. The source's in-house face turns on stylistic sets that give **I J i j l** slab serifs and flags, and draws figures with a slashed zero. Labels are uppercase, widely tracked and bracketed: `[ 2026 ]`, `Part [01]`.

| Role | Free stack (default) | Licensed (`fonts/licensed/licensed.css`) |
|---|---|---|
| Text | Hanken Grotesk (OFL) 400–600, 550 for headings | AngelList Sans VF |
| Display | DS Retro Alt (I J i j l slab glyphs drawn onto Hanken, OFL) → Hanken | AngelList Sans with `ss01 ss02 ss03` |
| Labels and figures | DS Retro Digits (DM Mono digits) → DS Retro Alt → Hanken | AngelList Sans with `tnum lnum ss01` |
| Code | DM Mono (OFL) | |

| Token | Size | Weight | Line | Tracking |
|---|---|---|---|---|
| `display-hero` | 4rem; `clamp(5rem, 1rem + 15.5vw, 15.5rem)` from 420px | 550 | .84em | −.002em |
| `display-cta` | 24vw | 550 | .82em | −.002em |
| `h1` | 45 → `min(100px, 6.95vw)` at 960 | 550 | 1.1 → 1em | −.002em |
| `h2` | 45 → 64 | 550 | 1.1 → 1em | −.002em |
| `h3` | 28 → 45 | 550 | 1.1em | −.002em |
| `h4` | 20 → 28 (sans) | 550 | 1.1em | −.002em |
| `body` | 16 → 20 | 400 | 1.25em | −.002em |
| `small` / `fine` | 14 / 13 | 400 | 1.5 | |
| `label` | 14 | 500 | 16px | .08em, uppercase |
| `label-big` | 14 → 32 at 960 | 500 → 400 | 16 → 30px | .08em, uppercase |
| `button-text` | 17 | 500 | 16px | .08em, uppercase |
| `odometer-text` | `min(360px, 26.4vw)` | 600 | .7em | −.03em |

Breakpoint steps are the source's: 420 and 960. Headings use weight 550 (a variable-font instance), never bold.
