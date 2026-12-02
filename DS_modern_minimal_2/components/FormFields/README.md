# FormFields

The default form on `ink`: underlined fields with mono labels, used for full contact pages and newsletter sign-up on dark grounds.

- **Field:** 3rem top padding; label `mono` in `concrete` (required star `orange`), 8px gap; control `lead` (24px) in `concrete`, transparent, no border, 2rem bottom padding; placeholder `graphite`. A 1px `graphite` rule under each field draws from the left (`data-line="x"`).
- **Select:** native select with the source's small triangle at right; `.is-placeholder` dims the value to `graphite` until a choice is made.
- **Checkbox:** 16px square, `graphite` with a 4px `graphite` border; checked: black fill, `orange` border.
- **Submit:** `.mm2-pill--ghost-concrete` (160 x 48, `concrete` fill, hover inverts to outline), 32px above. A success note fades in beside it (500ms).
- **Entrance:** label and control rise 45% with fade, 1.6s `ease-expo-out`, 200ms apart, when the field's bottom reaches the viewport bottom; the rule draws with them.
- **Contrast:** `graphite` placeholder on `ink` is 1.9:1 (the source's value). For an accessible variant use `steel` (4.8:1).
