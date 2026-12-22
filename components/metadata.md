# Metadata & Data Strings — Skillit Kit BDS
---
Metadata is information a machine records, such as times, IDs, distances and file sizes. Setting it in JetBrains Mono separates it from what people write, which is always in Work Sans.

Follows the [shared component rules](../rules/components.md).

## Metadata
All timestamps, IDs, distances, file sizes, and numeric data strings use the monospace stack.
```css
.meta {
  font-family: var(--font-mono);
  font-size: var(--text-0\.75x);           /* 12px metadata tier; family remains mono */
  font-weight: var(--text-0\.75x-weight);
  line-height: var(--text-0\.75x-leading);
  color: var(--color-foreground); /* opaque Iron; never fade small references */
  letter-spacing: var(--text-0\.75x-tracking);
}
```
This visually separates machine data from human content — a core distinction in the system. Chart footnotes and references use this approved Text-0.75x treatment: JetBrains Mono, 12px minimum at a 16px root, full-opacity Iron. No 14px tier or Iron-at-50% reference text.
