# Skillit BDS — detail for AI agents

Load this file when the task needs exact settings: type and spacing tokens, logo use, icons, photography, charts, layout or the Squarespace and Rails targets. [`LLM-INSTRUCTIONS.md`](../LLM-INSTRUCTIONS.md) is the core: read it first; it wins if the two ever disagree. Token values come from `tokens/tokens.json5`.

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
- **Contrast exceptions:** Painter’s Tape on Canvas is 4.2312:1 and remains an AA normal-text exception. Where AA is required, opt in to an accessible variant (`--color-link-accessible`, `--color-primary-accessible`, `--color-warning-accessible`) or use Iron for that context. The variants are never defaults: always start from the brand color, never apply them globally or in themes, templates or component defaults, and never use them as fills or chart colors. Default and accessible tokens are sets: a context (page, email, screen, document) uses one set or the other, never a mix. Accessible links hover to `--color-link-accessible-hover`, and an accessible context uses `--color-primary-accessible` for focus. The documented Traffic Cone display/hero accent on Canvas (24px+) is 2.6958:1, an existing brand exception, never a WCAG pass. Canvas text on Traffic Cone is prohibited; Iron text is 4.5443:1.
- **Humans vs. machine:** Work Sans = human content; JetBrains Mono = machine data. Keep the intentional 1:1 tier-size pairing, not an equal-x-height claim. Measured current Google Fonts ratios: Work Sans cap/x = 0.66/0.50, JetBrains Mono = 0.73/0.55 (x-heights 8px/8.8px at 16px). Mono reads slightly taller; no type-scale change. [Font sources and remeasurement policy](./design-reference.md#monospace--metadata).

**Buttons (CTAs):**
- Left-aligned, never centered. `align="left"` on wrapping `<td>` and inner `<table>`. Industry default is center; Skillit voice is left.
- **Icons on buttons:** icons that point where the action goes (forward arrows, external link, dropdown chevron) follow the label; icons that name the action or its object (add, edit, delete, back arrows) lead it. Arrows mean going somewhere; chevrons mean showing or hiding something on the page. See `components/buttons.md` and `components/icons.md`.
- Iron text on Cone background for primary CTAs. Sentence-case imperative copy.

## Typography

- **Case:** Sentence case everywhere. No title case, no all-caps (exceptions in `HARD-05`).
- **Alignment:** Flush-left only. Centered text banned.
- **Optical top alignment:** Align cap-height flush with adjacent elements using the measured Work Sans cap-height ratio (`0.66`) and the matching tier’s unitless leading token; remeasure if the deployed font differs. For Text-1x: `line-height: var(--text-1x-leading); margin-top: calc((0.66 - var(--text-1x-leading)) * 0.5em);` (`-0.37em` at 1.4 leading).
- **Optical balance on dark:** On dark surfaces, including Iron, subtract ~25 font-weight units to compensate halation (400 → 375).
- **Numbers in data contexts:** `font-variant-numeric: tabular-nums` — mandatory.
- **Smart quotes:** Angled quotes and apostrophes in human copy; straight quotes only in code.
- **Widows/orphans:** Use `text-wrap: balance` on headings and `text-wrap: pretty` on body. Where unsupported, test critical copy at every supported width and zoom setting; adjust the wording or apply a non-breaking space between the last two words only after checking that it does not cause overflow. `<wbr>` adds a wrap opportunity inside a long word; it does not prevent a final single-word line. Allow natural wrapping if a manual fix harms reflow.

## Logo and mark

- **Always include the logo in external communications.** Anything that leaves Skillit carries the Skillit logo: decks, documents, PDFs, emails, social posts, press materials, print and event collateral. Use the lockup; use the mark alone only where the lockup doesn't fit.
- **Clear space:** 12.5% (1/8 of lockup height) on all sides.
- **Horizontal lockup only.** No stacked or vertical variants. Never the wordmark alone.
- **Header and footer below 1280px:** Use the mark alone — never scale the lockup below 21px height.
- **SKILLIT Hire pages:** Use the SKILLIT Hire lockup (`assets/logo/lockup-hire-iron.svg`) wherever it fits, 32px high (`--logo-height`), or down to 24px in tight spaces. Where it does not fit, use the mark alone.
- **Header height:** `--logo-height: 32px` for both lockup and mark, always set explicitly. Never `height: auto`.
- **Treatments:** Iron on Canvas (default). Plaster on Iron surfaces. Single-color solid Iron or Canvas for print, embroidery and engraving. Single-color outline for embroidery and engraving only. Preserve the approved fixed artwork and its paint; UI-style hex restrictions do not authorize consumer recoloring.
- **Banned:** stretching, rotating, drop shadows, enclosing in shapes, raster formats (except approved 512px-height PNG exports for SVG-rejecting platforms), recreating in any tool.
- Full logo rules, sizes and variants: [`tokens/docs/logo.md`](../tokens/docs/logo.md).

## Icons and imagery

### SVG icons
- Tintable UI icons use `fill="currentColor"` to inherit host CSS color. Approved fixed SVG/graphic artwork and explicit source/export workflows may retain literal paint; never silently recolor logo consumers.
- 24×24px canvas, solid fill only. No strokes, outlines, gradients, shadows.
- Use familiar icons, semantic colors, and clear labels to communicate status. Never rely on shape or color alone. Outer shapes support familiar conventions, not a learned information-type code. Use a clear info label; a help glyph denotes help, not information by itself. See status colors under Accent/status roles. Status-glyph runtime props identify semantic meaning; canonical host/layer tokens supply runtime styling. Approved status exports retain semantic grounds and opaque white glyphs as source artwork. External images cannot inherit host color; runtime overrides require inline per-layer token styling, not a combined alpha mask. Never introduce new hardcoded semantic UI paint or recolor approved assets. Selection indicators belong to interactive controls and use Traffic Cone, not success green. Fixed logo artwork is exempt.

- **Imported names and geometry:** Use exact supplied paths and IDs from the [icon inventory](../components/icons.md#complete-imported-inventory), including user-selected `saw`, `concrete`, `pipe`, `user-hat`, and `user-round`. Success uses `check-circle.svg`, error `x-octagon.svg`, warning `exclamation-triangle.svg`, info `information-circle.svg` or `information-square.svg`, help `question-mark-circle.svg`; semantic props/classes stay independent of filenames. `phone.svg` is a handset, distinct from `device-phone-mobile.svg`; `user-circle.svg` is distinct from `user-round.svg`; Use `share.svg` for the three-node symbol and `arrow-up-on-square.svg` for the upward-arrow/square glyph. Follow the [naming and migration guide](../components/icons.md#naming-and-migration); do not use removed filenames as current paths or replace Skillit artwork with Heroicons. `play.svg` is a standalone triangle; circle play/pause variants retain opaque dark circles and white glyphs. Preserve opaque radio/checkbox/switch layers; never flatten multicolor exports into one mask. Switch-on retains a green right thumb on Plaster; switch-off a dark left thumb on Plaster, separate from Orange checkbox/radio/chip selection. Use canonical tokens for approved layer overrides; normalize eligible single-color raw paint only. Coordinate consumer assets and resolver paths; BDS edits do not deploy Rails/workspace migrations.

- **Legacy compatibility:** [75 archived prior-ID SVGs](../assets/icons/legacy/README.md) are frozen and excluded from the canonical set. Do not normalize, recolor, regenerate, or substitute them for new work. Their manifest supplies migration targets and byte hashes. Consumers must explicitly select `legacy/`; adding this folder does not restore old root paths or automatically migrate Rails.
- Full icon rules: [`rules/iconography.md`](../rules/iconography.md) and [`components/icons.md`](../components/icons.md).

### Photography
- Real workers on real job sites, eye-level or below, candid, hands visible. Adobe Stock preferred.
- No AI-generated imagery, fabricated scene/background composites, color grading, or staged “safety theater.” No high-angle framing of worker subjects; aerial environmental/project images are permitted. Grid collages of separate authentic photos are permitted, not fabricated merged scenes.
- **Iron overlay for text legibility only:** 50% opacity Iron behind text overlays. Standalone images get no overlay.
- Crop faces above the temples, never at forehead level.
- Full photography rules: [`rules/photography.md`](../rules/photography.md).

## Data visualization

- **Containers:** Plaster card, `16px` corners, no shadows.
- **Bars:** `0px` corners on axis-based charts — data is precision, not decoration. Comparison and progress bars: pill at both ends, value labeled. Presentation column charts (slides, ≤12 labeled bars, no axis): `16px` on all corners, each bar in its own Plaster column; see `rules/data-viz.md` §4.
- **Lines:** 4px stroke weight, data lines and gridlines alike. Y-axis gridlines only (Canvas); no X-axis gridlines, no bounding boxes.
- **Markers:** Squares or diamonds, `0px` corners. No circles.
- **Color:** Monochromatic is a default, not exclusive. Flat Iron context with a Cone insight is permitted; Cone alongside Painter’s Tape and other canonical palette colors is also permitted for purposeful categories. Require legends or direct labels, non-color cues, and actual-surface graphical/text contrast checks; never color alone. Scope meanings to the chart rather than banning data colors by their UI roles. For a monochromatic N-series treatment, optionally use equally stepped opacities of one base color: 100% / (100/N)% — 100/50 for two, 100/67/33 for three. Apply via `opacity` or `color-mix`; never define separate stepped hex values.
- **Maps:** Light base map for light mode. Supply-side data (worker availability) in Painter’s Tape; demand-side (job openings) in Traffic Cone.
- **Pie:** Solid, zero gap, zero stroke. No legends — labels outside the chart with 1px Iron leader lines.
- **References:** JetBrains Mono `Text-0.75x` (12px), opaque Iron; require approved source, date, cohort, and definition. No 14px or half-opacity reference text.
- **Tooltips:** Plaster background, 1px Iron border, `16px` corners.
- **Flowcharts:** Neutral Plaster decision nodes with Iron text. Do not use semantic fills unless a specific approved exception is documented. A single actionable CTA node may use Traffic Cone with Iron text.
- **Banned:** 3D, drop shadows, donut charts, radar charts, X-axis gridlines.
- Full chart rules: [`rules/data-viz.md`](../rules/data-viz.md).

## Layout

- **Surface hierarchy:** Canvas ground → Plaster cards → Iron structure → Traffic Cone signal. Four layers, no more. Iron may also be a surface (dark sections, dark-theme decks, floating menus and tooltips, footer band, backdrops and overlays).
- **Whitespace is structural mass.** Minimum `--space-16` (64px) vertical padding on desktop sections. When in doubt, add space.
- **Header/body alignment:** Header bars use the same horizontal margins and padding as the body content below them.
- **Grid:** 12-column desktop grid, fixed column spans; `repeat(12, minmax(0, 1fr))` is valid equal-track construction, not an ad hoc content ratio. No arbitrary percentage splits. Max content width `1200px`; use the canonical token and responsive header/body side-padding contract in [spacing](../tokens/docs/spacing.md).
- **Text width:** Body columns never exceed `70ch`.
- Full layout rules: [`rules/layout.md`](../rules/layout.md). Component specs: [`components/`](../components/README.md).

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
