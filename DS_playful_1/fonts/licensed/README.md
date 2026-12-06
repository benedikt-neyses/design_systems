# Licensed fonts (not included)

The source sets its titles in Bunch and its text in Aeonik Pro, both commercial typefaces (Aeonik Pro is from CoType Foundry; the site also loads Alfabet as a display fallback). They are not in this repository; the system ships free stand-ins in `../`.

| Role | Source face | Licence | Free stand-in (shipped) |
|---|---|---|---|
| display (titles, marquee, wordmark slot) | Bunch Bold 850, ExtraBold 800 | commercial | Bricolage Grotesque 800 / 700, `"opsz" 96` (SIL OFL) |
| text (everything you read, UI) | Aeonik Pro Regular 400, Bold 700 | CoType Foundry, commercial | Figtree 400 / 700 (SIL OFL) |

If you have a licence, drop these files here (this folder git-ignores font files):

- `Bunch-Bold.woff2`, `Bunch-ExtraBold.woff2`
- `aeonikpro-regular.woff2`, `aeonikpro-bold.woff2`

Then add, after `components/bundle.css`:

```html
<link rel="stylesheet" href="DS_playful_1/fonts/licensed/licensed.css">
```

The stacks already name Bunch and Aeonik Pro first. `licensed.css` adds the faces and resets `--display-weight` (800 → 850), `--marquee-weight` (700 → 800) and `--display-variation` (`"opsz" 96` → `normal`), so no component changes.
