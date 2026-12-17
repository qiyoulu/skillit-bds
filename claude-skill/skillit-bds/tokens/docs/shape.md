# Shape tokens — Skillit Kit BDS

**Canonical source:** `tokens/tokens.json5`. This page explains the corner radius and shadow tokens; the values below must match it, and `node scripts/validate.mjs` fails if they drift.

## Copy-paste block

```css
:root {
  --radius-sharp: 16px;
  --radius-soft: 16px;
  --radius-field: 24px;
  --radius-pill: 9999px;
  --shadow-overlay: 0 8px 24px #232F3629, 0 1px 2px #232F3614;
}
```

## Corner radius

Radius follows what an element is (`HARD-04` in `LLM-INSTRUCTIONS.md`).

| Token | Value | Use |
|---|---|---|
| none | `0` | Editable fields, checkbox boxes, axis-based chart bars and table rows |
| `--radius-sharp` | 16px | Static containers: cards, panels, photos, toasts and presentation column charts |
| `--radius-soft` | 16px | The same value as `--radius-sharp`; prefer `--radius-sharp` in new work |
| `--radius-field` | 24px | A field with a button inside that grows past one line, such as the chat input. At its 48px one-line height it is a pill; as it grows it becomes a rounded rectangle |
| `--radius-pill` | 9999px | Buttons, chips, comparison and progress bars, and a one-line field with a button inside, such as search |
| `50%` | circle | Radio, status and selection indicators, equal-sided icon buttons and headshots |

No other radius is allowed; 4px and 8px are banned. Radii are in px, not rem, because a corner is visual weight, not text. Print: hand-held print keeps 16px at 72px per inch; large format doubles it with the type, so cards on a banner use 32px.

## Shadow

| Token | Value | Use |
|---|---|---|
| `--shadow-overlay` | Iron at 16%, 0 8px 24px, plus Iron at 8%, 0 1px 2px | Layers that float over the page: menus, dropdown lists and floating action bars |

Nothing else casts a shadow (`HARD-02`). Cards, panels, modals and toasts separate from the page with surface contrast and space. The linter accepts `box-shadow: none` and `box-shadow: var(--shadow-overlay)` and fails any other shadow.
