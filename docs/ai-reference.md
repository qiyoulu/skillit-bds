# Skillit BDS — detail for AI agents

Load this file when the task needs type and spacing token detail, the core rules in full, or the Squarespace and Rails targets. Everything else is in the files listed under Where the rest lives. [`LLM-INSTRUCTIONS.md`](../LLM-INSTRUCTIONS.md) is the core: read it first; it wins if the two ever disagree. Token values come from `tokens/tokens.json5`.

## Type tokens

- `--font-primary`: Work Sans — all human text.
- `--font-mono`: JetBrains Mono — machine data only (timestamps, IDs, distances, file sizes, code). Never for running human copy or ordinary UI labels/headings; approved machine metadata, captions, chart references, and data displays may use it.
- Size tokens: `--text-0.75x` (12px, labels/captions minimum) through `--text-8x` (128px hero). Static layouts only (presentations, print, posters, PDFs) may also use `--text-12x` (192px), `--text-16x` (256px), `--text-24x` (384px), `--text-32x` (512px) and `--text-48x` (768px); never on web, app or email. Name size tokens by tier (`Text-2x`), not semantic aliases (`text-sm`). Use semantic HTML (`h1`–`h6`, labels, buttons, links) for meaning and accessibility; do not confuse HTML elements with token names. **No text renders below 1rem except approved `--text-0.75x` functional labels, captions, and machine references.** **Print:** build Figma print files at 72px per inch (1px = 1pt in PDF). Hand-held print (cards, documents) uses the pt column entered as px, minimum Text-0.75x print 9pt; business cards are all 9pt with the name at 600. Large format (banners, table covers, posters) is sized by viewing distance, about 1 inch of letter height per 10 feet, using the regular tiers; container radius scales with it (32px at 72px per inch on a banner). See `tokens/docs/typography.md` › Sizing print files.
- **Email typography:** Use Text-1x (16px / 1rem), Work Sans weight 400, line-height 1.4 as the default and minimum for readable email text—including footer contacts, addresses, copyright, legal links, captions, and source references. Use 600 for emphasis. Exception: personal email signatures match the email client's default body text (13px in Gmail) so they read as part of the message; set them no smaller than that default. Do not apply the general 12px Text-0.75x metadata exception to email. Larger canonical heading/display tiers remain available for marketing emails. Where variable weight 450 is unsupported, use the nearest supported regular weight and verify rendering. Allow contact rows to wrap on narrow screens; never shrink type or force horizontal overflow to keep them on one line.
- Mobile variants use the `-sm` suffix (`--text-2x-sm`). Display scales ×0.75 on mobile; `Text-1x` holds at 16px.

## Spacing tokens

- Base scale: `--space-1` (4px) through `--space-24` (96px), multiples of 4 at a 16px root, except `--space-1.5` (0.375rem / 6px) for small-viewport text lists.
- Macro: `--space-128` (fluid `clamp()`), aliased as `--space-page`. Prefer the alias in new work.
- Page side margin and column gap are one token: `--space-gutter` (`clamp()`: 16px to 512px, 32px at 768px and above). Do not write the 16/32 values by hand.
- Deprecated: the `--space-*x` aliases. Use the numeric token (`--space-8`, not `--space-2x`).
- **Units rule:** font-size, base spacing, and paired padding use `rem`; borders and container radii use `px`, circular indicators may use `50%`. Canonical macro `clamp()` spacing retains approved `px`/`vw` expressions. Local `em` is permitted only for optical alignment and documented indicator geometry, not ordinary gaps or paired padding.
- **Card padding:** feature cards (quote, author, standalone) use `--space-8` (32px); list cards (repeated in a grid or list, such as job listings) use `--space-4` (16px). One tier per grid. See `components/cards.md`.
- **Paired padding:** `--padding-0.75x` = `0.375rem 0.75rem` at 12px; `--padding-1x` = `0.5rem 1rem` at 16px; `--padding-1.5x` = `0.75rem 1.5rem` at 24px; `--padding-2x` = `1rem 2rem` at 32px. These canonical fixed pairs override universal `0.5em 1em` prose.

## Core rules in detail


- **Action vs. state:** Buttons, links, inputs, checkboxes, radios, and chips support actions. Pill (`9999px`) belongs to button-like actions/chips, not every interaction. Editable fields and checkbox boxes use `0px`; a field with a button inside has rounded ends (pill at one line, `--radius-field` if it grows; see `components/forms.md`); static tags are plain text with no container; static cards/panels/photos and toast bodies use `16px`. Inner radio/checkbox indicators show selection state; radio circles use `50%` geometry. Status icons, progress fills, and data fills are not actions. No intermediate container radii.
- **Accent/status roles:** Semantic message text, status icons, appropriate control fills, and purposeful canonical data colors retain their meaning-scoped roles. Semantic status icons use error = Toolbox red (`--color-error`), warning = Hard Hat yellow (`--color-warning`), success = Bottle Glass green (`--color-success`), info = Painter’s Tape blue (`--color-link`). Noninteractive does not mean neutral: only nonsemantic utility icons and completed progress use Iron. All checkbox, radio, and selection-chip indicators use Cone, not Bottle Glass; repeated selection indicators and orange focus rings are functional exceptions. Never semantic layout/container backgrounds, decorative fills, structural borders, or shadows. Hard Hat icons on Plaster are 1.8229:1 and on Canvas 1.6285:1, below the 3:1 graphical floor; retain yellow with triangle + label, document the limitation, and do not darken the palette or claim AA. Toolbox, Bottle Glass, and Painter’s Tape icons on Plaster meet 3:1; check each actual surface. Shape and label do not fix contrast. All toast types use Plaster bodies with Iron text and their semantic icon color; close controls use Iron with Traffic Cone focus. Toast bodies remain static 16px-corner feedback panels, not actions; only close/link controls are actionable. Layout backgrounds default to Canvas or Plaster; Iron is also a permitted surface for dark sections, dark-theme decks and documents, tooltips, the footer band (web and email), modal backdrops and photographic overlays.
- **No layout dividers or table gridlines.** Use whitespace and surface contrast. Where an existing component explicitly requires a functional boundary, it is Iron. Approved Cone checkbox, radio, and selection-chip indicator strokes/fills are selection-state exceptions, not semantic container borders. State also uses labels and shape; never color alone.
- **Action priority, not a color quota.** Use orange for primary actions, selection controls, and focus. Repetition is allowed when it serves the interaction. Keep one dominant CTA per section; supporting controls should not compete with it. Orange in charts follows its assigned data role. Never use it as decoration. See [checkboxes](../components/checkboxes.md). Supply/demand data encoding follows Data visualization below.
- **Focus outline:** Default 2px solid Traffic Cone with 2px offset. Cone on Canvas is 2.6958:1, below the 3:1 focus/UI floor; Cone on Plaster is 3.0177:1 and meets that floor. Keep orange as requested; do not promise AA on Canvas or quietly substitute Iron. Verify actual adjacent surfaces, clipping, keyboard visibility, and rendered native controls; preserve native focus in forced-colors mode. Flag unresolved surface contrast for review; the display-text exception does not waive focus contrast.
- **Contrast exceptions:** Painter’s Tape on Canvas is 4.2312:1 and remains an AA normal-text exception. Where AA is required, opt in to an accessible variant (`--color-link-accessible`, `--color-primary-accessible`, `--color-warning-accessible`) or use Iron for that context. The variants are never defaults: always start from the brand color, never apply them globally or in themes, templates or component defaults (the one automatic switch is `prefers-contrast: more`), and never use them as fills or chart colors. Default and accessible tokens are sets: a context (page, email, screen, document) uses one set or the other, never a mix. Accessible links hover to `--color-link-accessible-hover`, and an accessible context uses `--color-primary-accessible` for focus. The documented Traffic Cone display/hero accent on Canvas (24px+) is 2.6958:1, an existing brand exception, never a WCAG pass. Canvas text on Traffic Cone is prohibited; Iron text is 4.5443:1.
- **Humans vs. machine:** Work Sans = human content; JetBrains Mono = machine data. Keep the intentional 1:1 tier-size pairing, not an equal-x-height claim. Measured current Google Fonts ratios: Work Sans cap/x = 0.66/0.50, JetBrains Mono = 0.73/0.55 (x-heights 8px/8.8px at 16px). Mono reads slightly taller; no type-scale change. [Font sources and remeasurement policy](../tokens/docs/typography.md).

**Buttons (CTAs):**
- Left-aligned, never centered. `align="left"` on wrapping `<td>` and inner `<table>`. Industry default is center; Skillit voice is left.
- **Icons on buttons:** icons that point where the action goes (forward arrows, external link, dropdown chevron) follow the label; icons that name the action or its object (add, edit, delete, back arrows) lead it. Arrows mean going somewhere; chevrons mean showing or hiding something on the page. See `components/buttons.md` and `components/icons.md`.
- Iron text on Cone background for primary CTAs. Sentence-case imperative copy.

## Implementation targets


**Confirm the target before generating code.**

**Target A — Marketing (`www.skillit.com`), Squarespace:**
- Output: Figma prototypes, SVG exports, plain-text token values, custom CSS.
- Custom CSS is compiled by an old LESS (2.7). It adds the bare numbers inside a fluid `clamp()`, even inside `calc()` (`5.17rem + 3.54vw` becomes `8.71rem`), so `clamp()` always returns its maximum and mobile never scales down. Wrap the whole value in the LESS escape: `font-size: ~"clamp(6rem, 5.17rem + 3.54vw, 8rem)" !important;`. Do not use `calc()` for this; it fails on the live site. The `-sm` tokens stay as written; only Squarespace needs the escape. Verify on the live page at about 390px: the computed h1 size should be near 96px, not 128px.
- Squarespace has one button size per variant, so the variant selects the BDS tier and the block's small/medium/large setting is ignored: **primary** = BDS primary at Text-1.5x (12px / 24px, leading 1.3); **secondary** = BDS primary at Text-1x (8px / 16px, leading 1.4); **tertiary** = BDS secondary at Text-1x. Header and menu buttons are Text-1x. Weight is 600 on all three. Extend the 1x hit area to 44px with a pseudo-element (`components/buttons.md`). Squarespace's own selectors carry id weight, so override at `#siteWrapper` or with `!important`.
- DO NOT output: `tailwind.config.js`, ERB, Rails code.

**Target B — Product (`app.skillit.com`), Rails 7.2 (tailwindcss-rails, importmap):**
- Preserve the verified existing `main` integration: `config/tailwind.config.js`, CSS in `app/assets/stylesheets/onboarding.css`, and copied SVGs in `app/assets/images/bds/icons/` and `app/assets/images/bds/logo/`. Use ViewComponents or ERB partials for rendering, not as the SVG export directory. Review the existing foundation and current adoption status in the [README](../README.md#integration-points); do not relocate tokens to `application.css` or replace the architecture without engineering review.
- DO NOT output: npm instructions, Vite config, standalone HTML.
- Token exports for both targets: [`tokens/generated/tokens.css`](../tokens/generated/tokens.css) and [`tokens/generated/tailwind-theme.js`](../tokens/generated/tailwind-theme.js) (Tailwind keys include `gutter` and `page`).

## Where the rest lives

These files hold the full rules. Read the one the task needs; they are the source, and this file does not repeat them.

| Topic | File |
|---|---|
| Typography: case, optical alignment, dark-surface weights, tabular numbers, smart quotes, line breaks | [`tokens/docs/typography.md`](../tokens/docs/typography.md) |
| Radius and shadow | [`tokens/docs/shape.md`](../tokens/docs/shape.md) |
| Logo: lockups, clear space, sizes, Hire lockup, treatments | [`tokens/docs/logo.md`](../tokens/docs/logo.md) |
| Icons: grid, tinting, names, legacy archive | [`rules/iconography.md`](../rules/iconography.md), [`components/icons.md`](../components/icons.md) |
| Photography | [`rules/photography.md`](../rules/photography.md) |
| Charts and maps | [`rules/data-viz.md`](../rules/data-viz.md) |
| Layout: surfaces, grid, spacing, alignment | [`rules/layout.md`](../rules/layout.md), [`tokens/docs/spacing.md`](../tokens/docs/spacing.md) |
| Components | [`components/README.md`](../components/README.md), [`rules/components.md`](../rules/components.md) for the rules they share |
| Accessibility | [`rules/accessibility.md`](../rules/accessibility.md) |



## Figma paint audit

Run this with the Figma plugin API (for example `use_figma`) on each frame you made or changed, before you hand it over. It lists every solid fill or stroke that is not bound to a color variable. The list must be empty.

```js
const frame = await figma.getNodeByIdAsync(FRAME_ID);
const unbound = [];
for (const node of [frame, ...frame.findAll(() => true)]) {
  for (const key of ["fills", "strokes"]) {
    const paints = node[key];
    if (!Array.isArray(paints)) continue;
    paints.forEach((paint, i) => {
      if (paint.type === "SOLID" && paint.visible !== false && !paint.boundVariables?.color) {
        unbound.push(`${node.name} · ${key}[${i}]`);
      }
    });
  }
}
return unbound;
```

- When you bind a paint with the plugin API, give it the variable's own color too (`setBoundVariableForPaint({ type: "SOLID", color: canvasRgb }, "color", variable)`). A paint bound with a placeholder color such as black can still render that placeholder in screenshots and exports. Check a screenshot after binding.
- Instances of library components count: an override paint inside an instance is still a finding.
- Image fills and gradients from approved components (such as `scroll-fade`) are not listed and are not findings.
- Remove borders and grey divider strokes rather than binding them; the BDS has no layout lines (`HARD-02`).
- A grey with no BDS token (a placeholder block, muted text) maps to the nearest role: Canvas for a placeholder on Plaster, Iron for text. Never add a grey.

## Figma prototype checks

Play the prototype from start to finish before you hand it over. Settings can look right and still play wrong.

- **Bottom margin:** a scrolling frame ignores its own bottom padding when it plays. Put the padding on a content frame inside it that hugs its height.
- **Tints:** an opacity set on a variable-bound fill can reset to 100% inside an instance. Set the opacity on the layer.
- **Widths:** list the text in the phone frame and in the desktop frame and compare. Anything missing from one is a finding, except navigation links that moved into a menu.
- **Links:** every button leads somewhere, and the phone and desktop versions lead to the same screen.
