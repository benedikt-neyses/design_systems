# Licensed fonts (not included)

The source sets its names and titles in Founders Grotesk X-Condensed Bold and its reading text in Signifier Light, both commercial typefaces from Klim Type Foundry. They are not in this repository; the system ships free stand-ins in `../`.

| Role | Source face | Owner / licence | Free stand-in (shipped) |
|---|---|---|---|
| display (titles, names, note titles, wordmark slot) | Founders Grotesk X-Condensed Bold, declared at 700 | Klim Type Foundry, commercial | Sofia Sans Extra Condensed 800 (SIL OFL) |
| serif (tabs, sheet text, body) | Signifier Light, declared at 400 | Klim Type Foundry, commercial | Fraunces 300 with `"SOFT" 0, "WONK" 0` (SIL OFL) |
| mono (labels, facts, UI) | IBM Plex Mono 400 / 700 | SIL OFL | IBM Plex Mono (the same files) |

If you have a licence, drop these files here (this folder git-ignores font files):

- `founders-grotesk-x-condensed-bold.woff2`
- `signifier-light.woff2`

Then add, after `components/bundle.css`:

```html
<link rel="stylesheet" href="DS_modern_tabs_1/fonts/licensed/licensed.css">
```

`--font-display` and `--font-serif` already list the Klim families first. `licensed.css` adds the faces and resets `--display-weight` (800 → 700), `--serif-weight` (300 → 400) and `--serif-variation` (Fraunces axes → `normal`), so no component changes.
