# ContactPrompt

The closing orange section: a centred headline, an email field held between two giant parentheses, and a modal for the rest of the form. Behind it, a Perlin-noise field of ink blots that dissolves as you scroll in.

- **Ground:** `orange`, 100vh (min 640px). The field (`ModernMinimal2.perlinField`, shader in `assets/Shaders/`) mixes `orange` and `ink`; its noise strength starts at 3.2 when the section's top enters and scrubs to 0 as its bottom reaches the viewport bottom, so the blots clear exactly when the section settles. Time is frozen (14.4) like the source.
- **Headline:** `heading-xl` (80px), 80rem wide, centred, 10rem below. Chars rise 30% with fade, 1.6s `ease-expo-out`, `stagger-char`; the parentheses slide in from +/-200% at the same time.
- **Email field:** 400px x 14rem, `lead` centred, ink placeholder; parentheses 34 x 145px. The `CONTINUE` pill (outline, 120 x 48) stays disabled at 0.5 until the email is valid.
- **Modal:** `ink` card, `modal-width` (88rem), `radius-8`, 4rem padding, title `lead` in `orange`; inputs are `orange` blocks 56px tall with `radius-4`, two per row then full-width select and textarea; `.mm2-pill--orange` submit. In/out: y -40% to -50% with fade, 500ms `ease-power2-out`. While open the headline blurs (`blur-title`) and a 50% orange veil covers the field.
- **Close:** a 64px `ink` circle with an orange cross follows the pointer over the section (transform 600ms `ease-circ-out`) and hides while the pointer is over the modal.
- **Success:** `ink` box, orange text, auto-closes after a 5-second countdown.
- **Contact info:** mono labels and `lead` values under a drawn 1px `ink` rule.
