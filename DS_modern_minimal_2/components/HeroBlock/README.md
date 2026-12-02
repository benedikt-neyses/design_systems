# HeroBlock

The opening composition: an orange sheet with the display title, a monochrome media band under it, and a concrete/ink/orange aside column on the right.

- **Grid:** `1fr` + `aside-width` (36rem; 300px from 1025 to 1279px). Below 1025 the aside drops under the sheet.
- **Title:** `display-xl` (200px at 1440: 13.89vw / 0.96, -0.02em), 23rem from the top, 4rem from the left, max 104rem wide. Split by chars. The slash is `.mm2-slash`: the drawn kink (`assets/Icons/kink-slash.svg`) unless the licensed Aux Mono is loaded, in which case the real mono glyph is used.
- **Subline:** `lead` (24px / 1), absolutely placed at left 52rem, top 25rem, 32rem wide.
- **Media:** 60rem tall (80rem on tablets, 30rem phones), black-and-white imagery only (`filter: grayscale(1)` on anything in colour). The preview fakes footage with the Perlin field in concrete/ink.
- **Aside:** label block (`concrete`, 25rem top padding, `lead`), [StatusPanel](../StatusPanel/), [ExploreTile](../ExploreTile/). On desktop the aside is pinned and scrolls by the height difference (scrub).
- **Load sequence:** `[data-mask]` panels open top-down with clip-path in `duration-2000` on `ease-expo-in-out` (status panel 200ms later); at 1s the title chars rise 45% and fade, `duration-1600`, `ease-expo-out`, `stagger-char` 25ms; the subline and status list lines follow on the same clock.
