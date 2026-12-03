# HeroBlock

A full-height frame (`max-screen-height`, top padding `padding-hero`) with a drawing stage and a three-cell bottom row.

- Stage: line art or desaturated imagery, dashed guide rules, corner plus marks, orange `.m1-point` markers. The crosshair cursor shows a label over `[data-cursor]`.
- Bottom row (7 / 4 / 2): h1 bottom-left (words rise in), a body paragraph over a mono marquee ticker (hexagon icons, 30s), and an `--outline-2 --nav` button cell ("Discover more").
- On load: words reveal, paragraph fades up 0.1s later, guides draw, the art scales in from 1.3 over 1.6s expo.out.
