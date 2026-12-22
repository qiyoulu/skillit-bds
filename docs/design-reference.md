# Skillit brand design system (BDS)
**Last updated:** 2026-12-22

**Version 1.16 · December 2026**

**Release status:** v1.16. See the [v1.16 release notes](../releases/v1.16.md).

This is the map of the design system for designers and engineers. Each section gives the essentials and links to the file that holds the full rules and exact values. Those files are the source; this page does not repeat them, so it cannot fall out of date with them.

- **Everyone:** the plain-language guide is [`HUMAN-INSTRUCTIONS.md`](../HUMAN-INSTRUCTIONS.md).
- **AI agents and the Claude skill:** start with [`LLM-INSTRUCTIONS.md`](../LLM-INSTRUCTIONS.md).
- **Token values:** [`tokens/tokens.json5`](../tokens/tokens.json5) is canonical. The generated [CSS](../tokens/generated/tokens.css) and [Tailwind theme](../tokens/generated/tailwind-theme.js) come from it.

## At a glance

- **The rule:** technology should make humans more essential, not more expendable. Start from the worker's perspective.
- **The look:** documentary, not corporate. Materials on a job site, not generic SaaS.
- **Type:** Work Sans for human text, JetBrains Mono for machine data. Sentence case, flush left, dramatic leaps in scale.
- **Layout:** whitespace is structural. Canvas page, Plaster cards, Iron text. No divider lines or shadows, except the one overlay shadow for floating layers.
- **Shape:** square fields, 16px cards, pill buttons, rounded ends on fields with a button inside.
- **Accent:** Traffic Cone orange for the main action, selection and focus. Never decoration.
- **Photos:** real workers doing real work, at eye level, in natural color.
- **Copy:** plain, direct and backed by approved data.

## Color

Canvas, Plaster and Iron are the foundation. Traffic Cone marks action, selection and focus. Toolbox, Hard Hat, Bottle Glass and Painter's Tape carry status and meaning, never decoration. Peach marks a selected card. Some pairings fall short of WCAG; they are listed in [`docs/exceptions.json5`](./exceptions.json5) with the reason and a review date.

Full palette, contrast ratios, accessible variants and print values: [`tokens/docs/color.md`](../tokens/docs/color.md).

## Logo

Use the horizontal lockup wherever it fits and the mark alone where it does not; never the wordmark alone. Anything that leaves Skillit carries the logo. Use the approved files in [`assets/logo/`](../assets/logo/) and never redraw, recolor or stretch them. The single-color outline is for embroidery and engraving only. Skillit Hire pages use the Hire lockup. PNGs are 512px high, for platforms that reject SVG; `python scripts/export-logo-pngs.py --check` verifies them.

Clear space, sizes, treatments and the boot-tread pattern: [`tokens/docs/logo.md`](../tokens/docs/logo.md).

## Icons

Icons are tools, not decoration: solid, 24px, on a 2px sub-grid. Single-color icons inherit `currentColor`; the approved multicolor exports keep their paint. Use the files in [`assets/icons/`](../assets/icons/); the legacy archive is for old consumers only.

Grid, names, inventory and status icons: [`rules/iconography.md`](../rules/iconography.md) and [`components/icons.md`](../components/icons.md).

## Typography

One scale of tiers, from Text-0.75x (12px) to Text-8x (128px), with static-only tiers above for print and slides. Display sizes scale to 0.75x on mobile; body text holds at 16px. Weights rise with size. Optical alignment uses the measured Work Sans cap height of 0.66. Email text is never below 16px.

Scale, weights, leading, mobile and print sizes, punctuation and line breaks: [`tokens/docs/typography.md`](../tokens/docs/typography.md).

## Layout and shape

Separate content with space first, then alignment and type, then surface contrast, then a card. Body text never runs wider than 70ch. The desktop grid has 12 columns and a 1200px maximum width.

- Layout, surfaces and alignment: [`rules/layout.md`](../rules/layout.md)
- Spacing and padding tokens: [`tokens/docs/spacing.md`](../tokens/docs/spacing.md)
- Radius and shadow tokens: [`tokens/docs/shape.md`](../tokens/docs/shape.md)
- Components: [`components/README.md`](../components/README.md)
- Accessibility requirements and known limitations: [`rules/accessibility.md`](../rules/accessibility.md)

## Data visualization

Charts are utilitarian: a title that says what the chart shows, a source line in 12px mono Iron with its date, cohort and definition, and nothing decorative. Monochrome is the default; color only for purposeful categories with labels. No donut, radar or 3D charts, and no vertical gridlines.

Geometry, color, bars, maps, pies and flowcharts: [`rules/data-viz.md`](../rules/data-viz.md).

## Photography

Real, candid work, shot at eye level or below, in natural color. No AI-generated images, staged scenes or filters. A 50% Iron overlay only where text sits on a photo.

Subjects, framing, collages, sourcing and file specs: [`rules/photography.md`](../rules/photography.md).

## Voice

Plain language a newcomer can follow. Lead with the insight and approved data. Each channel has its own register and checks.

- Voice, vocabulary and banned language: [`voice/brand-voice.md`](../voice/brand-voice.md) and [`voice/banned.json5`](../voice/banned.json5)
- Examples: [`voice/copy-examples.md`](../voice/copy-examples.md)
- Channels: [`voice/channels.json5`](../voice/channels.json5)
- Story, audiences and the claim policy: [`brand/narrative.md`](../brand/narrative.md), [`brand/audience.md`](../brand/audience.md)

## Engineering handoff

Start with the [README integration points](../README.md#integration-points) and [verification commands](../README.md#verification). The Squarespace and Rails targets, including the Rails file paths to keep, are in [`docs/ai-reference.md`](./ai-reference.md#implementation-targets). A change here does not deploy anything; consuming apps adopt it in their own repositories, scoped to the work at hand.

## Other references

- [Conventions log](./conventions.md): industry conventions behind design decisions, with sources
- [Exceptions register](./exceptions.json5)
- [Proposed website structure](./website-structure-proposal.md), not live inventory
- [Release notes](../releases/)
