# Illustrations

35 thin-line technical illustrations (480 x 360 viewBox) from the source's sprite: wireframe solids, halftone fields, radial bursts, instruments. They carry the "data" metaphor in place of photos inside cards.

- Files: `assets/Illustrations/*.svg` (stroke/fill `currentColor`), and the same set as strings in `assets/illustrations.js` for inlining with `<span data-illustration="name">` + `ModernMinimal2.illustrate()`.
- Colour: one colour at a time, the text colour of the surface (`ink` on concrete/orange, `concrete` on ink). Never two-tone, never filled with orange (exception: `rings` uses its fill for the capsule body).
- Size: 36rem tall in solution cards (centred, `meet`), 240px in the loader. Do not crop.
- Motion: pop in from scale 0.5 with fade, 1.4s `ease-expo-out`, 100ms apart.
