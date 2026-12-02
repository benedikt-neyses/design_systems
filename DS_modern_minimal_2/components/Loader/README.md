# Loader

An `ink` curtain with a four-frame stepped icon animation while assets load, then a wipe upward.

- **Sequence:** four illustrations stacked in a 240px square, `steel`; each is visible for a quarter of a 1s cycle (`steps(1)` keyframes `mm2-seq`, delays 0, -0.75, -0.5, -0.25s). The source uses sonar, shoot, visibility, cube.
- **Caption:** `mono-s` "LOADING..." in `steel`, 96px below centre.
- **Exit:** `clip-path: inset(0) -> inset(100% 0 0 0)` in `duration-1600` on `ease-expo-in-out` (`ModernMinimal2.loaderOut`), then the header drops in (1s delay) and the hero masks start.
- Reduced motion: the first frame stays still.
