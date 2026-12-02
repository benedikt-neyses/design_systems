# SolutionSlider

Horizontal row of solution cards, each with a line illustration. Endless in both directions.

- **Header:** title `heading-m` (40px), 40rem wide, two lines; circle controls (`.mm2-circle`, 48px, `ink` with `concrete` arrows, 16px gap) bottom-right. Controls grow to 1.08 on hover (300ms).
- **Card:** 48rem wide, 3.2rem padding; illustration 36rem tall (`assets/illustrations.js`, `data-illustration`) with 8rem below; title `lead`; description `mono` (max 400px); outline `.mm2-pill` "EXPLORE". Cells are framed by 1px `steel` hairlines that draw in.
- **Hover:** card fills `orange` (200ms `ease-ui`), the pill fills `ink` with `orange` text.
- **Move:** one card per click, `duration-450`, `ease-power2-out`; clones at both ends make it endless.
- **Entrance:** controls slide in from +100px (1s `ease-power2-out`, 100ms apart); the first three illustrations pop from scale 0.5 (1.4s `ease-expo-out`, `stagger-item`).
- **Variant:** `.mm2-slider--on-ink` (ink ground, concrete text and pill; hover flips to orange with ink text).
