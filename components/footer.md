# Footer — Skillit Kit BDS
---
The footer closes the page with the logo, the copyright line and links to the main pages. Its dark Iron ground sets it apart from the content above.

Follows the [shared component rules](../rules/components.md).

## Footer
The footer anchors the bottom of the page using the Iron ground and Plaster (white) text. It is an approved Iron layout surface. It uses a flush-left vertical stack for the brand and a multi-column grid for navigation.
```css
.footer {
  background-color: var(--color-foreground); /* Iron */
  color: var(--color-surface); /* Plaster */
  padding: var(--space-128) 0; /* macro vertical spacing, never macro side gutters */
}
.footer-inner {
  box-sizing: border-box;
  width: 100%;
  padding-inline: var(--space-gutter); /* 16px to 512px, 32px at 768px */
  max-width: calc(var(--max-width-content) + 2 * var(--space-gutter));
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  gap: var(--space-128);
}
.footer-brand {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-16);
}
.footer-copyright {
  color: var(--color-surface);
  font-weight: var(--weight-regular-dark); /* 375 — light text on Iron reads heavier */
}
.footer-columns {
  display: flex;
  gap: var(--space-128);
}
.footer-col {
  display: flex;
  flex-direction: column;
}
.footer .nav-link {
  color: var(--color-surface); /* Plaster links on Iron */
  font-weight: var(--weight-medium-dark); /* 475 */
  display: block;
  margin-bottom: var(--space-8);
}
.footer .nav-link:hover {
  color: var(--color-surface);            /* stays Plaster: hover is the underline alone */
  text-decoration: underline;
}
.footer .nav-link:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
@media (max-width: 1279px) {
  .footer-inner { flex-direction: column; gap: var(--space-8); }
  .footer-columns { flex-wrap: wrap; gap: var(--space-8); }
}
```
The logo in the footer should be `lockup.svg` with `color: var(--color-surface)` on the container. Below 1280px, this hides and is replaced by `mark.svg` the same way as in the header. SKILLIT Hire pages use the SKILLIT Hire lockup wherever it fits instead.
