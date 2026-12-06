# Newsletter

The sign-up row: a red heading pill, a yellow field pill and a black square submit.

```html
<form class="p1-news" novalidate><label class="p1-news__heading title-2" for="nl">Get the newsletter</label>
  <input id="nl" class="p1-news__field" type="email" placeholder="Your email here">
  <button class="p1-news__submit" type="submit" aria-label="Subscribe">…arrow… …check…</button>
  <span class="p1-news__error" role="alert"></span></form>
```

- `Playful1.submit(form, onSubmit)` validates, flies the arrow out up-right (0.4s power4.out), raises a check (0.7s) and swaps back after 4s. Errors show in red under the field.
