# PageTransition

Four hairlines start at the page edges and close to the centre while the page clips with `clip-path: inset(var(--mask-percent))` (0 to 50% over 0.8s power1.in). The new page is swapped in, then lines and clip open again (0.8s power1.out).

`Modern1.pageTransition(container, () => swapContent())` returns a Promise.
