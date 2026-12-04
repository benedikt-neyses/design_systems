DS_modern_tabs_1 is an archive laid out as a filing cabinet. Every subject is a case file: a folder in its own flat, saturated colour with a curved tab carrying its name, stacked with the other folders of its category on a near-black desk. Open one and the cover swings back to reveal a paper dossier with punch holes, a paperclipped portrait, facts typed in mono and the story set in a light, bookish serif, followed by a scrapbook of photos and pastel notes you can pick up and throw. Names shout in tall condensed capitals; everything you read is quiet.

Extracted from mosbyfiles.com (its Nuxt stylesheets, computed styles, and the GSAP timelines and stores in its own JavaScript, read from source). Values are exact; the two commercial typefaces are swapped for free stand-ins named below.

## Content fundamentals

- **One case, one colour.** Each subject gets a folder colour that follows it everywhere: tab, folder, sheet punch holes, the Next card that leads to it. Categories group cases and take the colour of their first case.
- **Names are the interface.** Navigation is by name on a tab ("Frank Lloyd Wright", "I. M. Pei"), never by icon or number. Titles are the subject's name in capitals, nothing else.
- **Facts, then story.** The sheet separates hard facts (mono, label in bold: "Born:", "Studio:") from the narrative (serif paragraphs with a drop cap). Notes are a title with a date in brackets, "Robie House (1910)", and one or two plain sentences.
- **Measured, essayistic voice.** Category blurbs are one long balanced sentence. About copy argues a point in first person. No exclamation marks, no emoji, no marketing verbs.

## Colour

- The desk is `ink` #191919; text on it is `paper` #fdfaf7 (16.9:1). Sheets are `sheet` #fffcf9 with `ink` text (17.2:1). There is no light mode; the About panel is paper over the desk.
- Folders: `folder-red` #d71e1e, `folder-blue` #1e4bd7, `folder-green` #0c7866, `folder-purple` #581e70, `folder-yellow` #ffe927, `folder-black` #000. White text on all (5.1:1 or better) except yellow, which takes black (16.9:1). The yellow also marks the one call to action, Next.
- Notes are softer pastels with black text: `note-yellow` #ffde7a, `note-pink` #de96a1, `note-violet` #8f93f0, `note-blue` #8eaced, `note-teal` #79b6b2, `note-sky` #79b2ef.
- Photos are always black and white, so the folder colours are the only colour on screen. The one other red is `video-red` #db0505 for video links.
- Two source pairs are below AA and are flagged in the tokens: `gray` #787a7f on ink (4.09:1, the hero description only) and `signature` #b4b4b4 on paper (1.99:1, a decorative caption only).
- No gradients. Translucency only for the header glass (80% ink, blur 100px), the popup scrim (85% black) and the 5% `sheen` on a hovered cover.

## Type

| Role | Source | Ships with | Used for |
|---|---|---|---|
| `display` | Founders Grotesk X-Condensed Bold (Klim) | Sofia Sans Extra Condensed 800 (SIL OFL) | Names and titles in capitals: hero, case title, About statement, note titles, wordmark slot. |
| `serif` | Signifier Light (Klim) | Fraunces 300, `SOFT` 0, `WONK` 0 (SIL OFL) | Tabs, sheet story, hero description, About essay, infobox. |
| `mono` | IBM Plex Mono 400 / 700 | IBM Plex Mono | Categories, facts, notes, nav, Next button, footer. |

- Scale: hero width × .119 (≈163px at 1440) at .8; case title clamp(4rem, 2.25rem + 5.833vw, 7.5rem); popup title to 5rem; About statement 3.25rem; note title 2rem; tab 1.625rem; sheet text 1.75vw (24px at 1440, 30px at 1920); body 1rem; mono labels 1rem, notes 1.125rem, categories .75–1rem, footer .75rem uppercase.
- Display is always uppercase with line height .8. The serif is never bold or italic. Bold exists only in mono fact labels.
- The root font size steps with the viewport (12 / 13 / 14 / 15 / 16 / 18px at 320 / 768 / 1024 / 1025 / 1440 / 1920), and almost every size is rem, so the whole layout scales as one.

## Layout

- A fixed 60px glass header; side gutter 34px at 1440 (18–48px across breakpoints).
- Home: the hero title centred at the top, the folder stack under it at 90% width (full width ≤1024). The front folder is 80vh tall; each folder behind peeks out 60px higher. The last folder's cover holds the footer.
- Case: the name top left, then the folder with the sheet inside (an A4 page from 1025px, padding 90px, an 80px punch-hole margin), the category's other cases as vertical tabs down the right edge, then the scrapbook. The Next widget sits fixed bottom right.
- Sheet: two columns, facts and portrait on the left (about a third), story on the right; stacked below 768px.

## Shape and depth

- Folders and paper have a 4px radius on top; the Next widget and infobox are soft 20px cards; close buttons and punch holes are circles. Nothing else is rounded.
- The tab is the signature shape: a label between two curved shoulders (62 × 44, one path mirrored).
- Flat by default. Depth comes from stacking and 3D tilt (perspective 3000px, rotateX −3deg), and from four soft shadows that appear only in motion: a hovered cover, a swinging cover's edge and its 250px pulse, a lifted vertical tab.
- Paper has a fine grain; notes can tear along the bottom edge; photos get a 6px black frame and a paperclip.

## Motion

- Every hover is a CSS transition of 650ms `cubic-bezier(.33,1,.68,1)` (power2.out); hides and lifts are 325ms.
- The stack answers the pointer: hovering a tab tilts every page before it and every folder in front back by 3deg and drops them 1rem; hovering the right third also shortens the folders in front so the category description shows.
- Load: the stack drops in from −50% while the folders land from 200% below at 1.75 scale (.5s, 15ms apart), the title rises character by character (.9s from .4s, lines .2s apart), all power4.out.
- Opening a case is the hero moment: the cover swings 180deg about its left edge in 1.5s power3.inOut with a shadow pulse, the name slides in character by character (25ms apart), the tabs rise, and the scrapbook floats up from half a screen below.
- Page turns close the cover over the sheet and open it on the next case; the next case can also rise from the bottom of the window.
- Overscroll past the end of a case widens the Next button and fills it with paper; full at 2000px, the next case opens 350ms later.
- Scrapbook items drag and throw with soft edges (edge resistance .75, throw resistance 15000); wind roses turn to face the pointer; the About signature draws itself in 2.4s.
- Smooth scrolling (Lenis, lerp .075) in the source. `prefers-reduced-motion`: tweens jump to their end, CSS transitions are off, roses stay still.

## States

- Folder hover: tilt as above; a hovered first tab also lights its cover with a 5% white sheen and `shadow-stack`.
- Vertical tabs lift 10px with a shadow; the active one stays put.
- Nav items rest at 80% opacity and go to 100% on hover and for the current page.
- Close buttons scale to .97 with the × to 1.03 on hover, the × to 1.2 when pressed.
- The header hides while scrolling down a case past 300px and comes back on the way up.
- Focus: a 2px paper outline, 3px offset.

## Iconography

- Almost none. The interface is words on tabs. The glyphs that exist are small and functional: a chevron for categories, a play circle, a close ×, a right arrow on Next, all in `currentColor`.
- Drawn things carry the character instead: the tab shape, a paperclip, a scale bar, and a row of hand-drawn wind roses (white line art with hatched halves) that point at the cursor.
- Photography is black and white, framed, tilted a degree or two, pinned with a paperclip.
