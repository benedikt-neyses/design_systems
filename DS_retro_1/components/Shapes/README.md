# Shapes

The page is drawn with a 2px pen in the accent colour. There are four shapes and nothing else: square brackets, rules, round-cornered boxes and circles, all on a dotted ground. No shadows, no gradients, no fills except the accent hover.

| Shape | Value |
|---|---|
| Line weight | `border-width` 2px everywhere; `border-width-hair` 1px only in the footer |
| Card | 2px `currentColor`, `radius-card` 20px, ink inside |
| Bracket | `bracket-height` 36px, `bracket-arm` 10px, 8px from the label; 38px for icon links; the Join CTA scales it to 4.17vw arms of 2.08vw |
| Slash | 1 × 20px at 30 degrees (header crumb); 2 × 112px at 36 degrees (hero card aside) |
| Rule | 2px full-width rules open sections and separate rows |
| Circle | `radius-round` for the dots, discs and rings |
| Dots | canvas grid at 20px; CSS grid at 16px (`--dot-pitch-static`), 1px dots |
| Fill | an `--active` panel that opens from the middle line (`--fill-closed` → `--fill-open`) |
