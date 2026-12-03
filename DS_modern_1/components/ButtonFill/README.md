# ButtonFill

The signature button. On hover a 20-frame pixel sprite (`assets/Textures/pixel-mask.svg`, 10px pixels) walks across it in `steps(19)` over 580ms, filling it with ink; the label rolls up and the arrow slides out and back in (0.48s `ease-roll`). On leave the sprite runs again in the rest colour, so the button dissolves back.

```html
<a class="m1-btn" href="#"><span class="m1-btn__bg"></span>
  <span class="m1-btn__label"><span class="m1-btn__roll">Discover more</span><span class="m1-btn__roll m1-btn__roll--bot" aria-hidden="true">Discover more</span></span>
  <span class="m1-btn__icon"><span class="m1-btn__ico">…arrow-stroke…</span><span class="m1-btn__ico m1-btn__ico--bot">…</span></span></a>
```

| Variant | Rest | Pixels in | Pixels out |
|---|---|---|---|
| default (fill) | `brand`, white label | `primary` | `brand` |
| `--outline` | hairline `border`, `primary` label | `primary`, white label | `paper-exit` |
| `--outline-2` | hairline, `brand` label | `brand`, white label | `paper-exit` |
| `--nav` | transparent, no icon | `primary` | `paper-exit` |
| `--small` | 12px label, 0.7/2.2rem margins | as fill | |
| `--ctl` | icon only | `brand` | `paper-exit` |
| `--block` | full width | | |

- Label: Geist Mono 500, 14px, uppercase, one to three words. The icon cell is split off by a dashed divider (6px dash, 1px dot, 6px dash, 1px dot, 6px dash).
- States are classes the runtime sets: `is-fill-active`, `is-fill-entered`, `is-fill-exiting`, `is-fill-resetting`. Focus runs the same fill.
- Touch and tablet widths skip the sprite (as the source does).
