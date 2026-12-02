# NewsRow

Three equal cells of headlines on `concrete`, separated by hairlines that draw themselves.

- **Grid:** three columns from 1025px (1fr 1fr 300px on tablets, one column on phones). Cell padding 4rem (2.4rem/1.6rem phones).
- **Cell:** title `lead` (max 36rem, 24px below), description `mono`. Titles are sentence case, one sentence, no full stop.
- **Lines:** each cell has top, bottom (`data-line="x"`) and right (`data-line="y"`) hairlines in `graphite`, drawn from 0 in `duration-1150` on `ease-power3-out`, 90ms apart, as the cell's centre reaches the viewport bottom; the text reveals with them (lines rise 80%, chars fade 20ms apart), the second and third cells 250ms and 500ms later.
