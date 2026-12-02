# DataPanel

A quiet grey frame that holds one chart beside a chapter's text.

- **Panel:** `.mm-panel`, 41vw wide, `panel` fill, `radius-16`, padding 5vw (`--l` 1vw, `--m` 2vw, `--s` 4vw). Tablet: `--m`/`--s` turn sticky at 200px from the top; phone: full width, `radius-9`.
- **Charts:** inside a white rounded card. Use one ramp per chapter, matching its tag colour: `viz-mint-*` (chapters 1, 4, 7), `viz-coral-*` (2, 5, 8), `viz-violet-*` (3, 6, 9). Values in Instrument Serif, labels in Space Mono uppercase, hairlines `viz-grey-200`, text `viz-grey-500` to `viz-grey-900`.
- **Motion:** the source plays a Lottie per chart once on entry (`duration-2000`, linear) or scrubs it with scroll; the panel content parallaxes from -6% to 6% (`presets.dataParallax`). Bars grow from the baseline.
- No gridline fields, no legends inside the plot; a chart answers one question.
