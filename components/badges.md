# Badges & Status Indicators — Skillit Kit BDS
---
Badges tell people the status of something at a glance, such as a verified license or an expired certificate. Each one pairs an icon with a label, so the meaning never depends on color alone. For a choice or a filter, use a chip ([buttons](./buttons.md)). To say what just happened, use a [toast](./toast.md).

Follows the [shared component rules](../rules/components.md).

## Status badges
Status badges are **drawn icons with clear labels**. Use familiar icons, semantic colors, and clear labels to communicate status. Never rely on shape or color alone. The glyph supports the message; outer shape is not an information-type code (see `rules/accessibility.md`). Status badges have no colored chip background; their icons use semantic success green, warning yellow, error red, or info blue. The existing approved info text remains Painter’s Tape. Do not confuse badges with actionable selection chips or neutral progress/data roles in `tokens/docs/color.md`. Hard Hat on Plaster is below 3:1; assess whether the warning glyph is essential, retain a fully explicit label, and do not claim a contrast pass (`rules/accessibility.md`).
```css
/* Base badge — icon + label, no colored background */
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-family: var(--font-primary);
  font-size: var(--text-1x);            /* 1rem */
  font-weight: var(--weight-medium);       /* 500 */
  padding: var(--space-1) var(--space-2); /* 4px 8px */
}
/* Semantic host paint + supplied silhouette + label; label colors remain unchanged. */
.badge-success .icon { color: var(--color-success); } /* Bottle Glass — circle */
.badge-warning .icon { color: var(--color-warning); } /* Hard Hat — triangle */
.badge-error .icon { color: var(--color-error); } /* Toolbox — octagon */
.badge-info .icon { color: var(--color-link); } /* Painter’s Tape — supplied information circle */
/* Info — Painter's Tape text, no underline. */
.badge-info {
  color: var(--color-link);                /* Painter's Tape #007CA6 — info, no underline */
  text-decoration: none;                   /* never inherits link underline */
}
```

## Static tag
A static tag is a short, non-interactive label on a card or list row, such as "New" or "Close to you". It states a fact about the item. It is plain text with no container, so it cannot be mistaken for a text field or a button.

- **Container:** none. No fill, border, radius, shadow, or padding.
- **Text:** Iron (`--color-foreground`), weight 600, sentence case. Use Text-0.75x in dense layouts and Text-1x beside Text-1x card metadata.
- **Highlight:** one tag per card may use Traffic Cone (`--color-primary`) to mark something new, such as "New". It may be Text-0.75x or Text-1x, on Plaster or Canvas, and stays plain text with no container. This is a documented brand exception, not an AA pass: Cone text is 3.0177:1 on Plaster and 2.6958:1 on Canvas. Keep it to one short word that is not the only way to learn the fact (the item also appears in an "Added" or date line, or a filter). Where AA is required, opt the context in to the accessible color set (`--color-primary-accessible`).
- **Icon:** none.
- **Gap:** `--space-2` (8px) between tags. Two tags per card at most.
- **Not interactive:** no hover, no pointer cursor, no focus ring, no `role="button"`. If it acts (filters, toggles), it is a chip, not a tag; use the pill chips in `components/buttons.md`.
- **Status:** a tag that reports status (success, warning, error, info) is a status badge (see above), not a static tag. Do not add tinted fills or color dots: tints add colors outside the tokens, and a dot drops the glyph that keeps status clear without color.

```css
.tag {
  display: inline-block;
  color: var(--color-foreground);              /* Iron */
  font-family: var(--font-primary);
  font-size: var(--text-0\.75x);
  font-weight: var(--text-0\.75x-weight-bold); /* 600 */
  line-height: var(--text-0\.75x-leading);
  letter-spacing: var(--text-0\.75x-tracking);
}
.tag--large {
  font-size: var(--text-1x);
  line-height: var(--text-1x-leading);
  font-weight: var(--text-1x-weight-bold);
  letter-spacing: var(--text-1x-tracking);
}
.tag--highlight { color: var(--color-primary); } /* Brand exception: Text-0.75x or Text-1x, on Plaster or Canvas */
.tag + .tag { margin-left: var(--space-2); }
```
