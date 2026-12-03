# Licensed fonts (not included)

The source sets every word in AngelList's own typeface. It is not in this repository and is not sold; the system ships free SIL OFL stand-ins in `../`.

| Role | Source face | Owner / licence | Free stand-in (shipped) |
|---|---|---|---|
| sans (text, link rows) | AngelList Sans, variable 400-700, used at 400 and 550 | AngelList, in-house. The font's licence field limits use to AngelList's properties | Hanken Grotesk 400 / 550 |
| display (titles, `font-sans-ss02`) | AngelList Sans with ss01 + ss02 + ss03 | same | Hanken Grotesk 550 + DS Retro Alt (slab I J i j l) |
| label (`font-sans-ss01 slashed-zero`) | AngelList Sans 500, ss01, tnum, slashed zero | same | Hanken Grotesk 500 + DM Mono digits + DS Retro Alt |
| (loaded, unused on the page) | AngelList Display Regular | same | not needed |

If you are allowed to use them, drop these files here (this folder git-ignores font files):

- `AngelList_VF.woff2`
- `AngelList_Italic_VF.woff2`
- `AngelListDisplay_Regular.woff2` (optional)

Then add, after `tokens.css`:

```html
<link rel="stylesheet" href="DS_retro_1/fonts/licensed/licensed.css">
```

`--font-sans`, `--font-display` and `--font-label` already list `"AngelList"` first, and `licensed.css` switches on the stylistic sets through `--feat-display` and `--feat-label`, so nothing else changes.
