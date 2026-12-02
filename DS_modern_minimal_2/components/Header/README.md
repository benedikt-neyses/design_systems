# Header

Fixed bar: logo slot on the left, the burger pill on the right. No links in the bar; navigation lives in the [MenuPanel](../MenuPanel/).

- **Position:** fixed, `space-40` (4rem) from the top, page gutters (`.mm2-w`). On phones 20px from the top.
- **Burger pill:** 100 x 40px, `concrete`, `radius-pill`; two 2px lines (24px, the second right-aligned, 6px apart) and a mono `MENU` label. Hover nudges the lines 4px towards each other. `.is-active` crosses them (16px each, rotated 45deg) and swaps the label to `CLOSE`; every line change takes `duration-500`.
- **Entrance:** drops from `top: -100px` and fades in, `duration-1600` on `ease-expo-out` after `delay-header` (1s, after the loader).
- **Hide:** once the footer's top passes half the viewport the bar slides up (`translateY(-100%)`, `duration-300`, `ease-ui`).
- **Themes:** default fill/text `ink` on orange or concrete; `.mm2-header--on-ink` switches to `concrete` over dark sections (the source swaps by the section under the bar).
- The brand logo is excluded from this system; the slot is a placeholder 175 x 40px (140 x 32 on phones).
