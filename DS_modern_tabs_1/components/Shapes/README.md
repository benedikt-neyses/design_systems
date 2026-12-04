# Shapes

Folders, not cards: almost everything is a flat colour block with a 4px top radius and a tab rising out of its top edge. Three radii only.

| Token | Value | Use |
|---|---|---|
| `radius-folder` | 4px | Folder tops, sheet, notes, video card |
| `radius-card` | 20px | Next widget card and button, popup infobox |
| `radius-round` | 50% | Close button, punch holes |

- **The tab** (`assets/Icons/tag-side.svg`): a straight label between two curved shoulders, each `tag-height × 1.409` wide (62 × 44 at 1440). One path, mirrored for the start. It overlaps the folder by 1px so the seam disappears.
- **The stack**: each folder group sits `stack-group-offset` (60px) below the one behind it. Hovering tilts the groups in front back by `rotateX(-3deg)` about their bottom edge and drops them 1rem, under `perspective: 3000px`.
- **Depth** is flat colour plus four soft shadows used only during motion: `shadow-stack` (hovered cover), `shadow-folder` (cover edge while it swings), `shadow-cover` (250px pulse under a swinging cover), `shadow-tab-lift`.
- Paper gets texture from an SVG noise grain (`.mt1-sheet__grain`), notes can have a torn bottom edge (`.mt1-note--torn`).
