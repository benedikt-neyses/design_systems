# InsightsBlock

A pinned dark feature panel on the left, a grid of article cells scrolling past on the right.

- **Feature:** `panel-width` (72rem) x 100vh, `ink`, sticky. Image on top (black-and-white, 4.8rem below), then title `heading-m`, date `mono` at 60%, description at 60% (max 440px), and a `.mm2-pill--concrete` "READ MORE" (hover: transparent with concrete outline and text).
- **List:** cells of 36rem x min 36rem on `concrete`, content at the bottom, 2.4rem padding, `steel` hairlines right and bottom. Hover: `ink` ground with `concrete` text, `duration-400` `ease-ui`.
- **Feature entrance:** the image wrapper fades in from scale 1.2 and 1deg rotation (2s `ease-power4-out`), the image inside settles from 1.15 (1.6s `ease-power3-out`); text rises 30%, 60ms apart, from 300ms; date and button rise 20% at 400 and 500ms (1s `ease-power4-out`).
- **Cell entrance:** when its bottom reaches the viewport bottom: title lines rise 30% (60ms apart, from 300ms), date rises 20% (600ms `ease-power4-out`), hairlines draw.
- Phones: the feature becomes a normal block above a one-column list.
