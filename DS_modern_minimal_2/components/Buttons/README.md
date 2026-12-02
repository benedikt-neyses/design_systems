# Buttons

Every button is a 48px pill or circle with a mono uppercase label. Nothing is square, nothing has a shadow.

| Class | Size | Rest | Hover | Where |
|---|---|---|---|---|
| `.mm2-pill` | 120 x 48 | 1px `ink` outline | `ink` fill, `orange` text | Card "Explore", Continue (disabled 0.5) |
| `.mm2-pill--concrete` | 120 x 48 | `concrete` fill, `ink` outline | transparent, `concrete` outline + text | "Read more" on ink |
| `.mm2-pill--on-ink` | 120 x 48 | `concrete` outline | as base | Outline pills on ink |
| `.mm2-pill--ink` | 100 x 48 | `ink`, `orange` text | 90% | Subscribe on orange |
| `.mm2-pill--orange` | full x 48 | `orange` | transparent, `orange` text | Submit in the ink modal |
| `.mm2-pill--ghost-concrete` | 160 x 48 | `concrete` | transparent, `concrete` text | Submit on ink forms |
| `.mm2-circle` | 48 | `ink`, 16px arrow | scale 1.08 (300ms) | Slider controls (`--concrete` on ink) |
| `.mm2-burger` | 100 x 40 | `concrete` | lines nudge 4px | Header |

- All radii are `radius-pill` (24px) or 50%. Fills change in `duration-200` on `ease-ui`; there is no press state.
- Labels: one or two words, uppercase verbs or nouns (`EXPLORE`, `READ MORE`, `SUBMIT`).
- Focus: 2px outline in the current text colour, 3px offset.
