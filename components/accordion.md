# Accordion — Skillit Kit BDS
---
An accordion keeps short answers out of the way until someone wants one. Use it for common questions, where each person needs one or two answers and nobody needs them all. Do not hide anything a person must read before acting, such as consent, pay or a deadline.

Follows the [shared component rules](../rules/components.md). Where it goes on a page and how to write the questions: [Questions section](../rules/layout.md#questions-section).

## Anatomy
One Plaster card with 16px corners holds every question. Each row has:
1. **Question** — Work Sans, `--text-1x`, weight 600, Iron
2. **Chevron (24px)** — Iron, at the right, centered on the row. Down when closed, up when open.
3. **Answer** — Work Sans, `--text-1x`, weight 400, Iron, under the question

**The question is always heavier than its answer.** Both are 16px, so weight is what tells them apart once a row is open. Do not make the question larger instead; the section heading above the card is the next size up.

## Size

| | Phone (< 768px) | Desktop (≥ 768px) |
|---|---|---|
| Closed row, one line | 56px | 48px |
| Side padding | 24px | 24px |
| Card padding, top and bottom | 8px | 8px |
| Heading to card | 16px | 24px |

Rows touch, with no divider lines and no gap (`HARD-02`). A question that wraps makes its row taller.

## Behavior
- **Every question starts closed.** The list shows what is covered at a glance.
- **The whole row opens it,** not only the chevron.
- **Several can be open at once.** Opening one never closes another, so people can compare answers and nothing moves above the row they tapped.
- **Leave room for every answer.** Check the page with all of them open: nothing is cut off, and the bottom margin stays.

## CSS pattern
CSS URLs assume a component stylesheet beside `tokens/generated/tokens.css`; see `icons.md` before moving or inlining the CSS.
```css
.accordion {
  padding-block: var(--space-2); /* 8px */
  border-radius: var(--radius-sharp); /* static card, 16px */
  background-color: var(--color-surface); /* Plaster */
  color: var(--color-foreground);
  font-family: var(--font-primary);
  font-size: var(--text-1x);
  line-height: var(--text-1x-leading);
}
.accordion__question {
  display: flex;
  box-sizing: border-box;
  min-height: 56px;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2); /* 8px */
  padding: var(--space-3) var(--space-6); /* 12px 24px */
  font-weight: var(--text-1x-weight-bold); /* 600 */
  list-style: none; /* the chevron replaces the browser's triangle */
  cursor: pointer;
}
.accordion__question::-webkit-details-marker { display: none; }
.accordion__question::after {
  content: "";
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  background-color: currentColor; /* Iron */
  -webkit-mask: url('../../assets/icons/chevron-down.svg') center / contain no-repeat;
  mask: url('../../assets/icons/chevron-down.svg') center / contain no-repeat;
}
.accordion__item[open] > .accordion__question::after {
  -webkit-mask-image: url('../../assets/icons/chevron-up.svg');
  mask-image: url('../../assets/icons/chevron-up.svg');
}
.accordion__question:hover { background-color: var(--color-surface-hover); }
.accordion__question:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
.accordion__answer {
  max-width: var(--max-width-text); /* 70ch */
  margin: calc(-1 * var(--space-2)) 0 0; /* the answer sits closer to its question than to the next one */
  padding: 0 var(--space-6) var(--space-3);
  font-weight: var(--text-1x-weight); /* 400 */
}
@media (min-width: 768px) {
  .accordion__question { min-height: 48px; gap: var(--space-4); }
  .accordion__answer { margin-top: calc(-1 * var(--space-1)); }
}
@media (forced-colors: active) {
  .accordion__question::after { background-color: ButtonText; }
}
```

## Accessibility
- Use `<details>` and `<summary>`. The browser handles the keyboard and announces open and closed, with no script.
- The chevron is decoration. It has no label of its own.

## Why
Shared practice in public design systems, listed in `docs/conventions.md` › Accordions. The weights come from Skillit's type scale.

## Example
```html
<h2>Common questions</h2>
<div class="accordion">
  <details class="accordion__item">
    <summary class="accordion__question">Do I have to join?</summary>
    <p class="accordion__answer">No. The decision stays yours.</p>
  </details>
  <details class="accordion__item">
    <summary class="accordion__question">Does it cost anything?</summary>
    <p class="accordion__answer">Membership dues vary from region to region. Speak with a rep for more information.</p>
  </details>
</div>
```
