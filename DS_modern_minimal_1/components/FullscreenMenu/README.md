# FullscreenMenu

A full-viewport menu that wipes down in nine dark columns and lists editions as huge rolling rows.

- **Markup:** `.mm-menu` > `.mm-menu__cols` (nine `.mm-menu__col`) + `.mm-menu__main` (90vw) > `.mm-menu__head` and `a.mm-menu__row` items. Each row: `.mm-menu__fill`, left `.mm-menu__info` (year), `.mm-menu__title` of `.mm-menu__word`s (each word written twice, stacked), right info (`[ explore ]`).
- **Open:** `ModernMinimal.menu(el, [toggle]).open()`. Columns (`night`) grow 0 to 100% in `duration-1000` on `ease-wipe`, 30ms apart left to right; the head fades in at 500ms and rows at 600 / 700 / 800 / 900ms over `duration-400`. Burger morphs to a cross.
- **Close:** columns collapse right to left (30 to 270ms) on the same curve; rows fade bottom-up in 100 to 200ms; the menu leaves at about 1300ms.
- **Row hover:** fill appears in `duration-100` (`blue`, `yellow`, `rose` or `glass` per row); words roll up 50% in `duration-600` on `ease-roll`, 30ms apart (out: `duration-500`). Text turns `plum` on yellow and `salmon` on rose in `duration-200`. Rows are `radius-6`, padding 1.6vw.
- **Type:** rows `menu-item` (5.5vw / 4.8vw, wght 630, -0.01em); infos Space Mono 11px. The source locks page scroll while open (Lenis `stop()`).
