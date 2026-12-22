# Component Rules — Skillit Kit BDS
---
Every component follows these rules, so a button in an email and a button in Hire feel like parts of the same product. A component's own file says where it differs.

- **Use tokens for color, type and space.** One change to a token then updates every component. The values are in `tokens/docs/color.md`, `tokens/docs/typography.md` and `tokens/docs/spacing.md`. Never hardcode them.
- **Write labels in sentence case.** It reads faster, and names still stand out. Acronyms, proper nouns, anything a user typed and direct quotes keep their own capitals. The logo's wordmark is artwork, so this does not apply to it.
- **Match padding to the text size.** Buttons, fields and similar controls use the `--padding-*x` token with the same number as their text, so they keep the same proportions at every size. At a 16px root:

  | Text | Padding, vertical / horizontal |
  |---|---|
  | Text-0.75x | 6px / 12px |
  | Text-1x | 8px / 16px |
  | Text-1.5x | 12px / 24px |
  | Text-2x | 16px / 32px |

  Do not work out padding in `em` or use text sizes outside the scale. Email for Outlook may use the same values in pixels. See `tokens/docs/spacing.md`.
- **Show where the keyboard is.** Every interactive element gets a 2px solid Traffic Cone (`--color-primary`) outline with a 2px offset when it has focus, so people who do not use a mouse can follow along. Keep it orange, and leave the browser's own focus ring in place in forced-colors mode. Orange fails the 3:1 contrast target on Canvas (2.6958:1) and narrowly passes on Plaster (3.0177:1), so check the surface behind it. See `rules/accessibility.md`.
- **Make targets easy to hit.** In the app, the area people can press is at least 44px on touch screens and 40px with a mouse, in both directions. The hit area grows, not the control. Marketing pages follow the marketing hit area in `components/buttons.md`. See `rules/accessibility.md`.
