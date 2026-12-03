# ProblemCard

Four cells in a row. Head: mono name and a `[01]` index over a dashed rule. Middle: the line illustration in `border` grey on a square field. Body: h4 title and 14px copy.

On hover (or `.is-active`, e.g. the active slide on mobile):
- the illustration turns `primary` and redraws stroke by stroke (`ease-draw`, per-stroke timings), then its dashes fade in and flow;
- an 8px `brand` square appears and the name shifts 2rem right (0.4s `ease-ui`);
- the corner-frame grid fades in and the four corner plus marks scale in;
- the index darkens to `granite`.
