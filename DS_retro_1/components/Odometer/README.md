# Odometer

Big figures roll into place. Each digit is a ribbon of numerals that scrolls up to its value: the first digit counts 0..d, the second runs one extra lap (10 + d), the third and later two laps (20 + d), so the right-hand digits spin faster and longer.

```html
<div class="r1-odo-wrap">
  <div class="r1-odo-wrap__num" data-odometer data-value="6,017">6,017</div>
  <span class="r1-odo-wrap__label label-big">Companies<br>funded</span>
</div>
```

| Part | Value |
|---|---|
| Ribbon | `0..d` plus `10 × min(index, 2)` entries; separators stay put |
| Roll | `translateY(-100%)` in `duration-2000` `ease-odometer` `cubic-bezier(.42,.08,.04,1)` after `delay-odometer` (300ms) |
| Trigger | in view, once |
| Size | `odometer-text`: `min(360px, 26.4vw)`, weight 600, −0.03em, line-height .7em; label `label-big` aligned to its cap height |
| Digits | tabular lining figures; the free stack draws the digits in DM Mono for the slashed zero |

`Retro1.odometer(el)` returns `{ replay() }`. Reduced motion shows the final value.
