# MenuPanel

A floating concrete card, not a fullscreen takeover. It grows out of the burger's corner over an ink scrim.

- **Panel:** fixed `space-24` (2.4rem) from the top and right, `menu-width` (54rem, min 420px) x 50rem (min 380px), `radius-8`, `concrete`. Content sits at the bottom-left with 4rem sides and 2.4rem bottom.
- **Links:** `heading-l` (48px at 1440, 3.33vw), line height 1, with a `sup` count (`Solutions⁴`). Sub-items use `lead-loose` with the `↳` glyph hanging 32px left.
- **Open:** `scrim` (ink) to 0.6 in 250ms; the background scales from 0 at the top-right corner in `duration-800` on `ease-power4-out`; links rise 30px and fade in, 1s `ease-power4-out`, starting at 400ms, `stagger-menu` (50ms) apart.
- **Close:** links fade in 400ms; the background shrinks to 0 while drifting (+10%, -10%), 500ms `ease-power4-in-out`; scrim fades from 250ms. Esc, the scrim and the burger all close it.
- **Submenu:** `[data-submenu]` button toggles the next list's height 0 to auto, `duration-800` `ease-power4-in-out`.
- **Phone:** the panel fills the screen and turns `orange`.
