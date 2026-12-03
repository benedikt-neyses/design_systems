# Header

A fixed 48px bar on ink: wordmark, a 30-degree slash, the page crumb, five section links and a filled pill. A 2px progress line under it grows with the page scroll; a 2px rule at 10% opacity sits under the bar.

```html
<header class="r1-header">
  <div class="r1-header__bar">
    <a class="r1-header__brand" href="/"><span class="r1-header__mark">Brand</span><span class="r1-header__crumb r1-label">Year in review</span></a>
    <a class="r1-navlink" href="#intro"><span class="r1-label">Intro</span></a> …
    <a class="r1-pill" href="#"><span class="r1-label">Join us</span><span class="r1-pill__fill" aria-hidden="true"><span class="r1-label">Join us</span></span></a>
  </div>
  <div class="r1-header__progress"></div>
</header>
```

| Part | Rest | Hover / active | Motion |
|---|---|---|---|
| Nav link | label, no brackets | `[ DATA ]`: brackets fade in | opacity `duration-240` `ease-fill` |
| Active link | | brackets stay on | the last `[data-section]` above mid-viewport |
| Pill | filled `--active`, ink label | the fill collapses to its middle line, the outlined label shows | clip-path `duration-240` `ease-fill`; opacity 140ms ease, 120ms late going in |
| Progress | `scaleX(0)` | `scaleX(scroll progress)` | raw, no smoothing |
| Colour | `--active` | follows the section | `duration-600` `ease-fill` |

- Nav links hide below `md` (960px). Bar padding 10/8px, gutters 20 / 36 / 40 / 48.
- `Retro1.nav(header)` wires the links (smooth scroll, `is-active`) and the progress bar; `Retro1.auto()` does it for every `.r1-header`.
- `.r1-header--static` drops `position:fixed` (used in these previews).
