# CloseButton

A round close button: red with an ink × on popups, dark grey with a light × on the About page.

```html
<button class="mt1-close" aria-label="Close"><svg class="mt1-icon">…close…</svg></button>
<button class="mt1-close mt1-close--dark" aria-label="Close">…</button>
```

- 54px circle. `close-red` #ff0000 with `ink` (an icon, 4.4:1); `close-dark` #303030 with `close-dark-ink` #b6b6b6 (6.51:1).
- Hover: button scales to .97, icon to 1.03; pressed: icon 1.2. 325ms `ease-out-cubic`.
- Always give it an `aria-label`.
