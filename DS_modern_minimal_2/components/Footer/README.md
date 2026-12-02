# Footer

An `ink` card inset on an `orange` ground, wiped open from the bottom.

- **Ground:** `orange`, 4rem top, 1.6rem bottom, page gutters. A [newsletter](#newsletter) line sits above the card: mono label, `lead` input with ink placeholder, `.mm2-pill--ink` "SUBSCRIBE" pinned right.
- **Card:** `ink`, `radius-8`, padding 5.6rem 4rem 4rem, text `orange`. Starts clipped (`clip-path: inset(100% 0 0 0)`) and wipes up to fully open in `duration-1600` on `ease-expo-out` when its centre reaches the viewport bottom.
- **Nav:** columns of `lead` links with `sup` counts and `↳` sub-items (`lead`, 32px hanging indent). A mark slot (44px) on the far left. 8rem below.
- **Meta:** mono address and origin lines, offset to the right half (padding-left 52rem).
- **Wordmark band:** the source sets its logo at 23.4rem tall across the card. The logo is excluded; `.mm2-footer__slot` keeps the space.
- **Legal row:** `mono` items under the card, 12rem apart.

## Newsletter

`.mm2-newsletter`: form with 32px bottom padding, 5rem tall transparent input in `lead`, the ink pill absolutely at top-right. On ink grounds swap the input text to `concrete` and the pill to `.mm2-pill--concrete`.
