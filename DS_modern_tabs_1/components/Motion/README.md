# Motion

The source runs GSAP timelines on page transitions and plain CSS transitions on hover. `bundle.js` replays the GSAP timelines with the Web Animations API (same durations, start times and staggers; GSAP power eases map to cubic-bezier tokens), and `bundle.css` carries the CSS transitions.

| GSAP | Token | CSS |
|---|---|---|
| power2.out | `ease-out-cubic` | cubic-bezier(.33, 1, .68, 1) |
| power3.out | `ease-out-quart` | cubic-bezier(.25, 1, .5, 1) |
| power4.out | `ease-out-quint` | cubic-bezier(.22, 1, .36, 1) |
| power3.inOut | `ease-in-out-quart` | cubic-bezier(.76, 0, .24, 1) |

The moments (each tile in the preview replays one):

- **Home load** (`homeIntro`, power4.out): stack yPercent −50 → 0; groups from yPercent 200 and scale 1.75, .5s, stagger 15ms; title chars rise 100% per line, .9s at .4s + line × .2s; description from 2rem, .65s at .9s.
- **Stack tilt** (CSS): `.is-rotated` / `.is-unfolded`, 650ms `ease-out-cubic`.
- **Folder open** (`folder().open`, 1.5s power3.inOut): cover rotateY 0 → −180deg about its left edge; shadow 0 → 1 at .25s (.35s) and back at .6s (.3s); title chars from xPercent −150 at .65s (stagger 25ms); tabs rise from 110% at .85s (power3.out); scrapbook rises from 50vh at 1s.
- **Case title** (`caseTitle`): chars xPercent −100 → 0, .65s, stagger 25ms, power3.out.
- **Header hide** (CSS): translateY(−100%) in 325ms past 300px of downward scroll on a case page; back in 650ms.
- **Gallery** (`gallery`): every 5s, current image to yPercent −110 and next from 110, .6s power2.out; captions crossfade 650ms.
- **Next overscroll** (CSS + `next`): the card collapses to 56px and drops 4.5rem, the button widens 160 → 220px, the paper fill follows overscroll (500ms); full at 2000px, the next case opens 350ms later.
- **Signature** (`signature`): stroke 0 → 100% in 2.4s. The source asks for `power5.inOut`, which GSAP does not define, so it plays its default power1.out; that is what ships.

Scrolling in the source is Lenis (lerp .075). Under `prefers-reduced-motion` every tween lasts 1ms and the CSS transitions are off.
