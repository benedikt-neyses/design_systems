# Note

Scrapbook notes: a pastel sheet with a display title and a few mono lines, slightly rotated, sometimes torn along the bottom.

```html
<div class="mt1-note mt1-note--m" style="--note-bg:var(--note-yellow);--rot:1.5deg">
  <h3 class="mt1-note__title">Robie House (1910)</h3>
  <p class="mt1-note__desc">Long brick bands, a roof that floats past its walls…</p>
</div>
```

| Size | Width (fluid) |
|---|---|
| `--xs` | clamp(23.75rem, 5rem + 20.833vw, 30rem) |
| `--s` | clamp(26.25rem, 29.167vw, 35rem) |
| `--m` | clamp(28.75rem, −1.25rem + 33.333vw, 38.75rem) |
| `--l` | clamp(35rem, 14.375rem + 22.917vw, 41.875rem) |
| `--xl` | clamp(37.5rem, 30rem + 8.333vw, 40rem) |

Notes go full width on phones.

- Paper: `note-yellow`, `note-pink`, `note-violet`, `note-blue`, `note-teal`, `note-sky`. Text is black on all of them (7.6:1 or better).
- Title `.heading-4` (display 2rem), body `.par-2` (mono 1.125rem).
- Padding 5rem / 3.5rem / 7rem, title → body 3.125rem; all scale by .7 below 1440.
- `.mt1-note--torn` masks the bottom edge with a torn-paper SVG (the source uses a raster mask). Rotate with `--rot`; keep it within ±3deg.
