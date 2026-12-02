# Navbar

The fixed top bar: identity mark at left, the small chip lockup centred, a glass pill and the menu button at right.

- **Layout:** `.mm-nav`, 40px tall, `space-nav-top` (20px) from the top, `space-page` (30px) sides, `space-nav-gap` (16px) between groups. Left and right groups are 20vw wide each. Tablet: 18px; phone: 14px and 33px tall, the lockup and pill hide.
- **On blue / dark:** default classes. **On paper:** add `--light` to the lockup, the pill and the menu button (`glass-dark` fills, `ink` text).
- **Swap rule:** the source swaps to the light bar when the footer or a paper section scrolls under it, instantly (0ms display swap). Keep it `position: fixed` with `z-nav`.
- **Hovers:** the glass pill and menu button jump to a white fill with `hover-ink` labels with no transition; light buttons invert (100ms).
- The consumer provides the mark (the source uses a letter-spaced vertical SVG wordmark; this system ships none, so set initials in mono as shown).
