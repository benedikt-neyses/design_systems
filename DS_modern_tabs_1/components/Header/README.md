# Header

A 60px glass bar (80% ink, `backdrop-filter: blur(100px)`, 1px 10% white rule) fixed over everything. On the home page the wordmark sits centred and the nav right; on a case page the case name takes the left and the bar hides while you scroll down.

```html
<header class="mt1-header" data-hide-on-scroll>
  <div class="mt1-header__content mt1-container">
    <a class="mt1-header__logo logo" href="/">Case Files</a>
    <nav class="mt1-nav"><a class="mt1-nav__item" href="/about" aria-current="page">About</a></nav>
  </div>
</header>
<!-- case page -->
<header class="mt1-header mt1-header--case" data-hide-on-scroll>…<a class="mt1-header__logo logo">Frank Gehry</a>…</header>
```

- Nav items are mono 1rem, 2.5rem apart; inactive items sit at 80% opacity (100% on hover or `aria-current`).
- `.is-hidden` slides it up in 325ms; it returns in 650ms, both `ease-out-cubic`. `ModernTabs1.header(el, {casePage: true})` sets it from scroll direction after `header-hide-after` (300px), and `auto()` wires any header with `data-hide-on-scroll`.
- `.mt1-header--static` drops the fixed positioning (used in previews).
- The source's wordmark is a drawn logotype; the system leaves a `.logo` text slot for your own.
