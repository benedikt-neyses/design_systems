# StatusPanel

The dark instrument panel in the hero aside: a system list with status dots and a live binary readout.

- **Surface:** `ink`, text `concrete`, 4rem padding. Title `lead` (24px), list `mono` (12px uppercase) with two-digit indices `01.`.
- **Dots:** 4px circles, right-aligned, vertically centred, `concrete`; `.is-alert` turns one `orange` (use for at most one row).
- **Readout:** three columns of `steel` mono binary (`[data-binary]`), re-randomised every `binary-interval` (200ms) while on screen, with a bracket rail on the left whose bar breathes (`.mm2-graph-bar`: scaleY to a random 0.1 to 1, 600ms `ease-sine-in-out`, alternate, infinite).
- **Entrance:** in the hero it opens with a top-down mask 200ms after the sheet; title and items rise from 100% with fade, 40ms apart, `duration-1600`.
- Keep the copy factual and uppercase; numbers are always two digits.
