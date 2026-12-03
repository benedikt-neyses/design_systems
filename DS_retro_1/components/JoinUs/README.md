# JoinUs

The closing call: two words at 24vw between thick square brackets that scale with the viewport. Hover opens the `--active` panel across the word and both brackets.

```html
<div class="r1-join">
  <a class="r1-join__link" href="#"><span class="r1-join__word">Join us</span>
    <span class="r1-join__fill" aria-hidden="true"><span class="r1-join__word">Join us</span></span></a>
</div>
```

| Part | Value |
|---|---|
| Word | display stack, 550, 24vw, line-height .82em, 1.4vw top padding |
| Brackets | 4.17vw arms of `border-cta` 2.08vw, 5.56vw outside the word |
| Fill | the button fill: clip-path `duration-240` `ease-fill`, opacity 140ms, 120ms return delay |
| Spacing | 240px above, 48px below |
