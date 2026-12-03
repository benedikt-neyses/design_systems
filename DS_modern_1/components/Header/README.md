# Header

Fixed 8px from the top and sides, 44px tall, on paper. The left cell holds your mark (the source logo is not included); nav cells are 160px mono 12px uppercase, separated by hairlines; the last cell is the 200px brand-coloured "Contact us" with an arrow in the bottom-right.

- Hover a cell: a 7px corner tick slides in at the top right and the bottom tick slides out (0.4s `ease-ui`).
- Current page: a 6px `primary` square at the right of the cell.
- Dropdowns (Product, Resources) open with `grid-template-rows` 0fr to 1fr and opacity, 0.4s ease. Items invert to ink on hover.
- `data-autohide`: slides up by `header-hide` (-101%) on scroll down, returns on scroll up.
