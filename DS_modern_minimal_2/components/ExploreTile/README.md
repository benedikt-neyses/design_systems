# ExploreTile

The orange call-to-action block that ends the hero aside: a heavy drawn arrow top-right, a two-line label bottom-left.

- **Size:** full column width x 360px, `orange`, 4rem padding, label `lead` in `ink`.
- **Arrow:** `assets/Icons/explore-arrow.svg` (three 20-unit strokes in a 132 viewBox), 130px, 4rem from top and right. It draws itself when the tile's centre reaches the bottom of the viewport: stroke-dashoffset to 0, `duration-1400`, `ease-expo-out`, 100ms delay.
- **Label:** chars rise 45% and fade, `stagger-char`.
- One per page. The label is a short imperative ending with a full stop.
