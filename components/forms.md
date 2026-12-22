# Form Inputs — Skillit Kit BDS
---
## Rules
- All components use tokens from `tokens/docs/color.md`, `tokens/docs/typography.md`, and `tokens/docs/spacing.md`. Never hardcode values.
- Use sentence case for authored labels, buttons, and UI text; preserve acronyms, proper nouns, user-entered capitalization, and verbatim quoted content. The fixed wordmark is an asset exception.
- **Paired padding:** Controls and input fields use the canonical `--padding-*x` token matching their text tier in `rem`: Text-1x = 8px / 16px, Text-1.5x = 12px / 24px, Text-2x = 16px / 32px at a 16px root. Text-0.75x = 6px / 12px, the same half-size / full-size ratio. See `tokens/docs/spacing.md`; do not derive local `em` padding or use unapproved type sizes. Outlook email may use an explicit approved pixel fallback matching the chosen canonical pair.
- Every interactive element needs a visible focus state: 2px solid Traffic Cone (`--color-primary`), 2px offset. On Canvas this is a documented contrast failure (2.6958:1); on Plaster it narrowly meets 3:1 (3.0177:1). Keep Orange in authored contexts, preserve native and forced-colors focus, and verify the actual adjacent surface; see `rules/accessibility.md`.
- Touch targets: at least 44px on touch screens and 40px with a mouse, in both dimensions (app). The hit area grows, not the control; see `rules/accessibility.md`.

## Input fields
Fields are **Plaster on Canvas** — the surface separates them from the ground. State is signaled by a status indicator (drawn icon) plus message text, never by changing the border. Structural borders remain Iron; documented checkbox and chip selection paint is an exception, not input validation paint (see `tokens/docs/color.md`). Corner radius is `0` on input fields — inputs align flush with cards and content grids; container rounding belongs to cards (16px) and button-like controls (pill). Editable inputs remain actionable but use 0px; small selection/status circles are approved geometry exceptions, and the search field is a pill (see Search field below). No drafting line — inputs separate purely through their Plaster surface against the Canvas ground.
```css
.input {
  background-color: var(--color-surface); /* Plaster — field separated from Canvas ground */
  border: none;
  border-radius: 0;
  color: var(--color-foreground);
  font-family: var(--font-primary);
  font-size: var(--text-1x);              /* 16px */
  font-weight: var(--text-1x-weight);       /* canonical body weight: 400 */
  line-height: var(--text-1x-leading);
  box-sizing: border-box;
  min-height: var(--touch-target-min);
  padding: var(--padding-1x);             /* 8px 16px — canonical pair for Text-1x */
  width: 100%;
}
.input-wide { width: 100%; } /* opt-in for textareas / long-form — same as default, kept for explicitness */
.input:hover:not(:disabled) {
  background-color: var(--color-surface-hover); /* Plaster hover — same token as cards and secondary buttons */
}
.input:focus {
   outline: 2px solid var(--color-primary);      /* Traffic Cone focus; Canvas contrast exception — see accessibility.md */
  outline-offset: 2px;
}
.input::placeholder {
   color: var(--color-foreground-hover);
}
```
**Hover.** A hovered field swaps its fill from Plaster to `--color-surface-hover`, the same token as a hovered card or secondary button. Fill only: no border, outline, or text color change. Iron text on the hover fill is 10.1932:1, and the placeholder (`--color-foreground-hover`) stays readable. Hover holds while the field is focused, and the focus ring does not change. Disabled fields do not respond. Applies to `.input`, textareas, and `.select`.

**Labels:** Above the field, not inside (placeholder is not a label). `--text-1x` size, `--weight-medium`, Iron. Gap from label to input: `--space-2` (8px), the same as input to status row. Gap between field groups: `--space-5` (20px).

**Required fields.** Required inputs display an asterisk (`*`) beside the label in Traffic Cone (`--color-primary`). The input carries the HTML `required` attribute for native form validation. No visual border change — the asterisk is the signal.

**Placeholder vs. default value.** Numeric inputs (pay, distance, years) display a placeholder (e.g., `-` or `$0`) until the worker types a value. Never pre-fill with `0` as a real value — it confuses "unfilled" with "zero."

**Stacked forms on desktop.** Inputs fill their container — a card or a column in the 12-col grid. The container carries the max-width constraint (e.g., `--max-width-content` or the column span), so the input doesn't stretch to the viewport edge. On mobile, the container is narrow and the input reads as full-width. On desktop, the container caps the input at a readable width.

**Bounded numeric inputs.** Inputs that represent bounded ranges should use the HTML `min`/`max` attributes to enforce bounds. Example: commute distance input uses `min="0" max="100"` (miles). The worker cannot enter a value outside the range — native validation handles it without custom error states.

## Keyboard and autofill
Set these on every matching field, so phones open the right keyboard and offer saved details.

| Field | Attributes |
|---|---|
| Phone | `type="tel" autocomplete="tel"` |
| Email | `type="email" autocomplete="email"` |
| Sign-in or text code | `type="text" inputmode="numeric" autocomplete="one-time-code"`, one field, not one per digit |
| Pay | `inputmode="decimal"` |
| Years, miles and other whole numbers | `inputmode="numeric"` |
| ZIP code | `type="text" inputmode="numeric" autocomplete="postal-code"` |
| First and last name | `autocomplete="given-name"` and `autocomplete="family-name"` |
| Password | `type="password"` with `autocomplete="current-password"` to sign in, `"new-password"` to create one |
| Search | `type="search" enterkeyhint="search"` |

- **Autofill is for the person's own details.** When an employer types a worker's phone or email, use `autocomplete="off"`.
- **Offer choices before typing.** Use a select, chips or suggestions when the answers are known, such as a trade or state.
- **Keep the field in view.** The field being typed in stays visible above the keyboard, with its label and error.

## Icon placement beside fields
When an input field carries an icon — a status indicator, a trailing action, a descriptor — the icon sits on the right side of the field. Text and label stay on the left. The gap between the field and the icon depends on whether the pair hugs.

**Two cases, same rule as buttons:**

| Case | When | Icon position | Gap |
|---|---|---|---|
| Does not hug | The field is part of a laid-out form with room around it — standard form rows, dedicated field blocks | Icon at the far right of the field's row, label and input on the left | Auto — let the layout spread them. The icon sits at the end of the row. |
| Hugs | The field is inline with its action or status — search fields with a trailing search icon, inline validation status, entries inside a denser row | Icon immediately after the field, on the right | 4px fixed — a single 4px gap between the field's visible edge and the icon. |

- **Icon on the right, label on the left.** Same direction as buttons. A leading icon on the left of a field is a different pattern (a prefix or a decorative status mark) and is not covered here — when it appears, it is not paired with the field as an action, and the gap rule does not apply.
- **Trailing action icons (clear, open calendar) are hugging by default.** The icon is part of the field's interaction surface and the pair is exactly as wide as the field content. Use the 4px gap. Search is its own pattern: the submit button sits inside the pill field (see Search field). The clear/x icon on a filled field is the same case.
- **Status icons beside a field (error octagon, success checkmark) sit in the field's row, on the right, and do not touch the field.** They are a separate element from the input — they live in the row, after the field, with the same gap the row's layout produces. Do not glue a status icon to the field's edge with a 4px gap unless the whole field+status pair is hugging (rare for validation states — usually the field has room).
- **The 4px gap is between field and icon, not between icon and whatever is after it.** When a hugging field+icon pair sits in a row with other content after it, the gap on the far side of the icon is whatever the row's layout produces — do not extend the 4px inward to the next element.
- **Do not put a second icon on the left of the field just because the right has one.** A field with an icon on both sides is a different construct (prefix + suffix) and is not in the current brand vocabulary. If a design calls for it, treat each side separately and do not apply the 4px rule symmetrically.

## Search field
A pill field with a round Traffic Cone search button inside its right end, as on the help center (Webflow `.help-search.in-form` + `.search-submit`). The pill is the one exception to 0px inputs: search is a standalone, button-like control rather than a field in a form grid, and the submit button nests inside it.

| Part | Spec |
|---|---|
| Field | Plaster (`--color-surface`) on Canvas, `--radius-pill`, no border, 48px minimum height (`--space-12`) |
| Field padding | `--space-2` (8px) top and bottom, `--space-4` (16px) left, `--space-16` (64px) right so text never runs under the button |
| Text | Text-1x, weight 400, Iron (`--color-foreground`); placeholder `--color-foreground-hover` |
| Button | 40px Traffic Cone (`--color-primary`) circle, inset `--space-1` (4px) from the field's right end, vertically centered |
| Button icon | 24px search icon, Iron, centered; no visible text |
| Field hover | `--color-surface-hover` |
| Button hover | `--color-primary-hover` |
| Focus | Field and button each get the 2px Traffic Cone ring, 2px offset |

```css
.search { position: relative; }
.search-input {
  width: 100%;
  min-height: var(--space-12);                       /* 48px */
  padding: var(--space-2) var(--space-16) var(--space-2) var(--space-4);
  border: none;
  border-radius: var(--radius-pill);
  background-color: var(--color-surface);
  color: var(--color-foreground);
  font: var(--text-1x-weight) var(--text-1x) / var(--text-1x-leading) var(--font-primary);
}
.search-input::placeholder { color: var(--color-foreground-hover); }
.search-input:hover { background-color: var(--color-surface-hover); }
.search-submit {
  position: absolute;
  top: 50%;
  right: var(--space-1);                             /* 4px inset */
  transform: translateY(-50%);
  width: var(--touch-target-min);                    /* 40px */
  height: var(--touch-target-min);
  border: none;
  border-radius: var(--radius-pill);
  background-color: var(--color-primary);
}
.search-submit::after {                              /* a mask, because an external SVG cannot take the host's color */
  content: "";
  position: absolute;
  inset: calc(50% - var(--space-3));                 /* 24px, centered */
  background-color: var(--color-foreground);         /* Iron */
  -webkit-mask: url("../../assets/icons/magnifying-glass.svg") center / contain no-repeat;
  mask: url("../../assets/icons/magnifying-glass.svg") center / contain no-repeat;
}
@media (forced-colors: active) {
  .search-submit::after { background-color: ButtonText; }
}
.search-submit:hover { background-color: var(--color-primary-hover); }
.search-input:focus-visible,
.search-submit:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
```

- **Label.** The field keeps a real `<label>`, visually hidden (the help center uses "Search"); the placeholder describes what is searched ("Search support articles") and is not the label.
- **Button name.** The button is a real submit button named "Search" (`aria-label` or value text hidden), with the icon decorative. It is a separate target from the field.
- **Iron on Traffic Cone** is 4.5443:1 for the icon; Plaster field on Canvas separates by surface alone, as other inputs do.
- **Graphics.** Illustrations that show a search (e.g. the homepage enterprise map) draw this same field at 2×: 96px pill, 48px left inset, 80px button inset 8px, 48px icon.

## Search suggestions
A panel under a search field that updates as people type. Use it where search filters live; a submit button still runs the full search.

- **Panel:** Plaster, 16px corners, 16px padding, directly under the field with an 8px gap, as wide as the field.
- **Groups:** results grouped by type in a fixed order (for example Candidates, then Pools). Each group has a Text-0.75x bold heading.
- **Rows:** the item's name in Text-1x bold, with one detail line under it in Text-1x regular (trade and place, or a count). Rows are at least 44px tall.
- **Last row:** "See all results for “query”", which runs the full search. Enter does the same.
- **Keyboard:** Down Arrow moves into the panel, Enter opens the highlighted row, Escape closes the panel and returns focus to the field.

## Chat input
The text field for a conversation, such as a message thread or an AI chat. It follows the search field: a pill with a 40px Traffic Cone circle inside its right end.

| Property | Value |
|---|---|
| Field | Plaster on Canvas, 24px corners (`--radius-field`, half its 48px one-line height), 16px left padding, 4px top, right and bottom padding |
| Text | Text-1x, Iron; placeholder `--color-foreground-hover`. The pill grows to more lines as people type. |
| Send button | 40px Traffic Cone circle, 24px Iron `arrow-up` icon, no visible text, inset 4px from the right end |

- **Corners stay 24px as it grows.** At one line the field is 48px tall, so 24px corners make it a pill, matching the search field. As people type more lines it becomes a rounded rectangle instead of stretching into a capsule. The send circle's 20px radius, inset 4px, stays concentric with that corner (24 − 4 = 20). The send button sits at the bottom right, so it stays next to the last line.
- **Button name.** A real button named "Send" (`aria-label`), icon decorative.
- **The send arrow is the button, not an arrow added after a label.** Do not write "Send →" or "Send ↑".
- **Enter sends; Shift+Enter adds a line.** On mobile the keyboard's return key adds a line, and the button sends.

## Fields on Plaster
Fields separate from their ground by surface. On Canvas a field is Plaster; on a Plaster surface (an app header, a card, a panel) a field is Canvas. Hover and focus follow the same rules in both cases.

## Dropdown
A native select with a decorative down-chevron in a sibling wrapper. The wrapper uses a CSS mask painted with its own `currentColor` (Iron); an external SVG background image does **not** inherit the element’s text color. Keep the chevron down while focused: native select focus does not prove that the popup is open. Do not reference an absent up-chevron asset or simulate an open state with `:focus`.

CSS URLs assume a component stylesheet deployed beside `tokens/generated/tokens.css`; see `icons.md` for relocation rules.

```css
.select-wrap {
  position: relative;
  display: inline-block;
  color: var(--color-foreground);
  max-width: 18ch;
}
.select {
  box-sizing: border-box;
  appearance: none;
  background-color: var(--color-surface);
  border: none;
  border-radius: 0;
  color: inherit;
  font-family: var(--font-primary);
  font-size: var(--text-1x);
  font-weight: var(--text-1x-weight);
  line-height: var(--text-1x-leading);
  min-height: var(--touch-target-min);
  width: 100%;
  padding: var(--padding-1x);             /* 8px 16px — canonical pair for Text-1x */
  padding-right: calc(2 * var(--space-4) + 1em);
}
.select-wrap::after {
  content: '';
  position: absolute;
  top: 50%;
  right: var(--space-4);
  transform: translateY(-50%);
  width: 1em;
  height: 1em;
  background-color: currentColor;
  -webkit-mask: url('../../assets/icons/chevron-down.svg') center / contain no-repeat;
  mask: url('../../assets/icons/chevron-down.svg') center / contain no-repeat;
  pointer-events: none;
}
.select:hover:not(:disabled) { background-color: var(--color-surface-hover); }
.select:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
.select-wrap:has(.select:disabled) { opacity: 0.5; }
@media (forced-colors: active) {
  .select { appearance: auto; padding-right: var(--space-4); }
  .select-wrap::after { display: none; }
}
```

```html
<label for="trade">Trade</label>
<span class="select-wrap">
  <select class="select" id="trade" name="trade">
    <option value="carpenter">Carpenter</option>
    <option value="electrician">Electrician</option>
  </select>
</span>
```

**Chevron icon:** `assets/icons/chevron-down.svg` has a 24×24 viewBox, rendered at 1em. It signals a choice control, not popup state. A custom listbox may rotate this glyph only when its real `aria-expanded` state changes; that is a different component from a native select.

**Why 1em:** The wrapper and select must share their font size. At 16px body text the chevron is 16px; at a larger text tier it scales with the field.

**Accessibility:** The select gets its accessible name from its associated `<label>`. The CSS pseudo-element is decorative, noninteractive, and absent from the accessibility tree. Screen readers announce the native select’s label and value.

## Focus and a11y
- An input with a trailing action icon (search, clear) — the icon is a separate tappable control, not part of the input's touch target. Its own touch target follows `rules/accessibility.md`. Do not let the input's padding absorb the icon's hit area.
- An input with a status icon (error, success) — the icon is decorative unless it is also a tappable control that opens help or details. If it is not tappable, `aria-hidden="true"` and the status is conveyed by the accompanying text. If it is tappable, it gets its own label and its own 40px touch target.
- The input itself is focusable. The icon beside it is not part of the input's focus ring unless the icon is inside the input's form control (which it should not be — keep it as a sibling, not a background layer on the input).
