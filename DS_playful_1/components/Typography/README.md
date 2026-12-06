# Typography

Two faces only: a heavy, inky display for every title and a plain grotesque for everything you read. Titles are sentence case and short; statements end with a full stop ("Home, but louder.").

| Class | Size at 1440 | Fluid | Use |
|---|---|---|---|
| `display-hero` | 72 / 1 | clamp(38px, 5vw, 5vw) | The hero line on a photo, white, centred |
| `display-xl` | 48 / 1 | clamp(28px, 3.333vw, …) | Inner-page headings |
| `title-1` | 33 / 1 | clamp(28px, 2.292vw, …) | Card titles, the arrows band |
| `title-2` | 25.5 / 1 | clamp(22px, 1.771vw, …) | Value cards, newsletter heading |
| `title-3` | 22 / 1.1 | clamp(22px, 1.354vw, …) | Feature-list titles |
| `marquee` | 15 / 1.1, 700 | clamp(14px, 1.042vw, …) | Marquee words, copyright |
| `lead` | 24 / 1.1 bold | clamp(20px, 1.667vw, …) | Hero description |
| `subtitle` | 16 bold | | The one bold line under a card title |
| `body` | 15 / 1.2 | clamp(14px, 1.042vw, …) | Card descriptions, CTA labels |
| `list` | 16 / 1.8 | | Feature rows over a rule |
| `label` · `nav` · `nav-index` · `button` · `caption` | 14 · 12 bold · 14 bold · 14 bold · 12 | | Pills, tiles, amenities |

- Every size is the source's `value at 1920 / 1920 × 100vw` with a clamp floor, so the page scales as one picture; under 1024 fixed sizes take over (tokens.css).
- A card title sits at the bottom of its card with one short paragraph under it. Never more than two lines of title.
- Bold text-face is for one labelling line per block (subtitle, tags, nav); paragraphs stay regular.
