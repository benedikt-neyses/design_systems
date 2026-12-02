# Licensed font (not included)

The source sets all sans text in one commercial family. It is not in this repository; the system ships a free SIL OFL stand-in in `../`.

| Role | Source face | Foundry / licence | Free stand-in (shipped) |
|---|---|---|---|
| sans (headings 600/700, text 500) | BT Grotesk | Brand Type, commercial desktop/web licence | Geist 500 / 600 / 700 |
| mono | Geist Mono Medium | Vercel, SIL OFL | Shipped as is: this *is* the source face |

If you own a licence: drop `BTGrotesk-Regular.woff2`, `-Medium`, `-SemiBold`, `-Bold` (and the `-Italic` / `-MediumItalic` / `-SemiBoldItalic` / `-BoldItalic` files if you have them) here. This folder git-ignores font files. Then add

```html
<link rel="stylesheet" href="DS_modern_1/fonts/licensed/licensed.css">
```

after `tokens.css`. `--font-sans` already lists `"BT Grotesk"` first, so nothing else changes.
