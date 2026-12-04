# Typography

Three voices: a condensed bold display in capitals for names and titles, a light serif for everything you read, and a monospace for labels, facts and UI. The source sets them in Founders Grotesk X-Condensed Bold and Signifier Light (both Klim, paid) and IBM Plex Mono; the system ships Sofia Sans Extra Condensed 800 and Fraunces 300 as stand-ins and Plex Mono as is.

Every style is a class in `tokens.css` with the source's fluid sizes and media steps:

| Class | Family | Size at 1440 | Line height | Use |
|---|---|---|---|---|
| `.hero-title` | display | width × .119 (≈163px) | .8 | Home title, two lines, centred |
| `.heading-1` | display | clamp(4rem, 2.25rem + 5.833vw, 7.5rem) | .8 | Case name above the folder |
| `.heading-2` | display | clamp(2.66rem, 1.49rem + 3.9vw, 5rem) | .8 | Popup title |
| `.about-title` | display | 3.25rem | .8 | About statement |
| `.heading-4` | display | 2rem | 1 | Note titles |
| `.logo` | display | 2rem | 1 | Wordmark slot and case name in the header |
| `.tab-label` | serif | 1.625rem | 1.25 | Folder tabs (nowrap) |
| `.sheet-text` | serif | 1.75vw (24px, 30px at 1920) | 1.4 | Sheet paragraphs, drop cap on the first |
| `.par-1` | serif | clamp(1rem, .875rem + .417vw, 1.25rem) | 1.4 | Hero description |
| `.body` | serif | 1rem | 1.4 | About copy |
| `.par-2` | mono | 1.125rem | 1.4 | Note body |
| `.info` | mono | 1rem | 1.4 | Sheet facts; label at 700 |
| `.nav` | mono | 1rem | 2rem | Nav, Next button |
| `.caption` | mono | clamp(.75rem, .833vw, 1rem) | 1.4 | Folder categories and descriptions |
| `.footer` | mono | .75rem uppercase | 1 | Footer line |

- Display is always uppercase and tight (.8). Never set reading text in it.
- The serif is light, never bold or italic. The display and serif weights are variables (`--display-weight`, `--serif-weight`) so `fonts/licensed/licensed.css` can swap faces without touching components.
- Mono is the only face with bold, and only for fact labels.
