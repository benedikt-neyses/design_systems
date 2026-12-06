# Field

Form fields for the booking drawer: outlined pill inputs and a select whose options unroll as pills.

```html
<div class="p1-field"><label class="p1-field__label" for="n">Full name *</label><input id="n" class="p1-input"></div>
<div class="p1-select"><button class="p1-select__button" aria-expanded="false"><span class="p1-select__value">Choose one</span>…</button>
  <div class="p1-select__pane"><ul class="p1-select__list"><li><button class="p1-select__option">Student</button></li>…</ul></div></div>
```

- Inputs fill white on focus. The chosen option is purple. The pane opens with a clip-path wipe (1s expo.out) and closes in 0.7s.
