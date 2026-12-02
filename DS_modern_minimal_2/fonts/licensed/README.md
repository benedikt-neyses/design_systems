# Licensed fonts (not included)

The source uses three commercial typefaces. They are not in this repository; the system ships free SIL OFL stand-ins in `../`.

| Role | Source face | Foundry / licence | Free stand-in (shipped) |
|---|---|---|---|
| sans | NON Sans Medium | Non Foundry, commercial desktop/web licence | Inter Tight 500 |
| mono | Aux Mono Regular | ATK Studio, commercial | Azeret Mono 400 |
| serif | PP Editorial New Light | Pangram Pangram, free for personal trial, commercial licence for use | Newsreader 300 (opsz 72) |

If you own licences: drop `NON-Sans-Medium.woff2`, `AuxMono.woff2` and `PPEditorialNew-Light.woff2` here (this folder git-ignores font files) and add

```html
<link rel="stylesheet" href="DS_modern_minimal_2/fonts/licensed/licensed.css">
```

after `tokens.css`. Every `--font-*` stack already lists the licensed family first, so nothing else changes. The `.mm2-slash` glyph also switches from the drawn SVG to the real Aux Mono slash (see `components/HeroBlock`).
