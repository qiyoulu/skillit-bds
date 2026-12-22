# Text Links — Skillit Kit BDS
---
Links take people somewhere else: another page, a file or a source. Links in running text are always underlined, so people can find them without relying on color. For the main action in a section, use a [button](./buttons.md).

Follows the [shared component rules](../rules/components.md).

## Links
Links are Painter's Tape, always underlined. Never a fill, never a button-style treatment.
```css
a {
  color: var(--color-link);               /* Painter's Tape #007CA6 */
  text-decoration: underline;
  text-underline-offset: 2px;
}
a:hover {
  color: var(--color-link-hover);         /* Painter's Tape hover: 5.3511:1 on Canvas, 5.9901:1 on Plaster, passes AA */
  text-decoration-thickness: 2px;
}
a:focus-visible {
   outline: 2px solid var(--color-primary);     /* Traffic Cone focus; Canvas contrast exception — see accessibility.md */
  outline-offset: 2px;
  border-radius: 0;
}
```
**Hover.** Two cues, never one: the color steps to `--color-link-hover` and the underline thickens from 1px to 2px. The hover color is darker than the resting Painter's Tape, so it clears 4.5:1 on both Canvas and Plaster where the resting link does not on Canvas (4.2312:1). Visited links keep the resting color. Nav links and footer links are not body links and follow `navigation.md` and `footer.md`.

**On non-Skillit dark backgrounds:** Use Canvas underlined text instead of Painter's Tape — Painter's Tape does not pass contrast on dark surfaces.

## Link text
Link text says where the link goes or what it does, out of context. Never "here", "click here" or a bare "read more" (screen-reader users often list links on their own). Good: "Read about the DPR partnership", "See open roles".

## Photography & Media
Photography uses multiply only when placed on a light background and intended to integrate with the Canvas ground.
```css
.photo-on-light-background {
  mix-blend-mode: multiply;
  display: block;
  width: 100%;
  height: auto;
}
```
