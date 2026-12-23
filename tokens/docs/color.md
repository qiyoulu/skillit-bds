# Color Tokens — Skillit Kit BDS
**Canonical source:** `tokens/tokens.json5` (machine-readable). This file is the human-readable spec; never add a token here without adding it there.
---
## Rules before you use this file
- **Brand colors are the defaults. Accessible variants are opt-in, never defaults.** Start every design, template, theme, component, and editor color setting (such as Squarespace Site Styles) with the brand colors. Switch a whole context to an accessible variant only when that context requires AA and the brand color fails it. Default and accessible tokens are separate sets: a context uses one set or the other, never a mix. See [Accessible variants](#accessible-variants-opt-in-never-defaults).
- Use ONLY the tokens listed here. Never approximate or invent colors. Use canonical `color-mix()` hover expressions and documented functional opacity treatments (data marks, pending-progress track, backdrops, disabled controls, placeholder text); do not invent derived palette tokens.
- Every token has designated message, control, and data roles. Scope meanings to the use: UI semantics do not ban purposeful chart categories.
- Primary surfaces are Canvas and Plaster; Iron is the foreground and the one dark surface (dark sections, decks, tooltips and the footer band). **Action priority, not a color quota:** Use orange for primary actions, selection controls, and focus. Repetition is allowed when it serves the interaction. Keep one dominant CTA per section; supporting controls should not compete with it. Orange in charts follows its assigned data role. Never use it as decoration.
- **Accent/status roles:** Meaningful message text, semantic status icons, appropriate functional control fills, and purposeful canonical data colors. Semantic status icons use error = Toolbox red (`--color-error`), warning = Hard Hat yellow (`--color-warning`), success = Bottle Glass green (`--color-success`), info = Painter’s Tape blue (`--color-link`). Noninteractive does not mean neutral: only nonsemantic utility icons and completed progress use Iron. Checkbox, radio, and selection-chip control paint uses Traffic Cone, not Bottle Glass: unselected radio/chip outlines and selected fills are orange. Keep chip pills Plaster with Iron text; the contrasting inner check glyph is Iron (4.5443:1 on Cone), not Canvas (2.6958:1). Focus rings also use Cone. Charts may use Cone alongside Painter’s Tape and other canonical palette colors for purposeful categories with legends or direct labels and non-color cues; monochromatic is a default, not exclusive. All toast types use Plaster bodies with Iron text and their semantic icon color; close controls use Iron with Traffic Cone focus. Toast bodies remain static 16px-corner feedback panels, not actions; only close/link controls are actionable. No colored success/error/warning toast-background exception remains. Canvas and Plaster are the default layout surfaces. Iron is also a permitted surface: dark sections, dark-theme decks and documents, floating menus and tooltips, the footer band, functional modal backdrops and photographic text-legibility overlays. On Iron, text and icons are Plaster (13.7135:1) or Canvas (12.2506:1).
- **No layout dividers or table gridlines.** Use spacing, alignment, type hierarchy, and surface contrast instead. Only explicitly specified functional component boundaries use Iron. Input validation state stays in icons/text, not colored field borders. The documented Traffic Cone checkbox, radio, and selection-chip indicator strokes/fills are selection exceptions, not structural border tokens.
- **Focus rings:** default 2px solid Traffic Cone (`--color-primary`) with 2px offset. Cone on Canvas is 2.6958:1, below the 3:1 UI/focus floor; Cone on Plaster is 3.0177:1 and meets that floor. Keep orange as requested; do not claim AA on Canvas or quietly substitute Iron. Check actual adjacent surfaces, clipping, keyboard visibility, and rendered native controls; preserve native focus in forced-colors mode. Flag unresolved contrast for review. See [accessibility](../../rules/accessibility.md). where a context requires the 3:1 focus floor on Canvas, opt in to `--color-primary-accessible` for that context (not a default) for the ring (4.5289:1 on Canvas).
- **Painter's Tape (blue):** text without underline = **info**; text with underline = **link**; info status icons also use Tape. Never a decorative or ordinary control fill; purposeful chart categories, including supply-side data, are data-fill exceptions. Informational toasts use Plaster with Iron text and a Tape information icon (`information-circle.svg`).
- **Info text size floor:** Painter's Tape on Canvas is 4.2312:1 — fails WCAG AA for normal text (needs 4.5:1). Keep info/link text at `--text-1x` (16px) or larger regardless, and prefer Iron for any text where AA compliance is required; treat Painter's Tape on Canvas as a soft exception pending a color review. where a context requires AA, opt in to `--color-link-accessible` for that context (not a default) (4.5244:1 on Canvas) instead of Iron.
- Use familiar icons, semantic colors, and clear labels to communicate status. Never rely on shape or color alone. Outer shape supports conventions, not an information-type code.
- Contrast depends on the actual foreground, background, and use. Verify text and graphical contrast on rendered surfaces; a passing text pairing does not establish icon or focus contrast. Hard Hat icons on Plaster are 1.8229:1 and on Canvas 1.6285:1, below the 3:1 graphical floor; retain yellow with triangle + label, document the limitation, and do not darken the Hard Hat swatch or claim AA for it; where a context requires AA, opt in to `--color-warning-accessible` for that context (not a default). Toolbox, Bottle Glass, and Painter’s Tape icons on Plaster meet 3:1; check each actual surface. Shape and label do not fix contrast. All toast types use Plaster bodies with Iron text and their semantic icon color; close controls use Iron with Traffic Cone focus. Toast bodies remain static 16px-corner feedback panels, not actions; only close/link controls are actionable. No colored success/error/warning toast-background exception remains.
---
## Core palette
| Token             | Name     | Hex       | CMYK (provisional, unprofiled) | Spot (Coated / Uncoated) | UI Role                                            |
| ----------------- | -------- | --------- | -------------- | -------------- | -------------------------------------------------- |
|| `--color-background`      | 📜 Canvas | `#F7F1ED` | 0, 2, 4, 3     | Paper — not an ink | Primary background — all surfaces default to this  |
| `--color-surface` | ⬜️ Plaster  | `#FFFFFF` | 0, 0, 0, 0      | Paper — unprinted stock | Elevated surfaces, cards, and isolated form inputs |
| `--color-foreground`      | ⬛️ Iron | `#232F36` | 35, 13, 0, 80 | 433 C / 433 U  | Foreground, neutral utility icons, completed progress |
| `--color-primary` | 🟧 Traffic Cone     | `#EF6F1A` | 0, 65, 100, 0  | 158 C / 158 U  | Primary action, selection indicators, focus, purposeful data |
| `--color-warning` | 🟨 Hard Hat | `#FEB11C` | 0, 30, 100, 0  | 1235 C / 1235 U | Non-fatal alerts, warning messages/icons           |
| `--color-error`   | 🟥 Toolbox  | `#C8102E` | 2, 100, 85, 5  | 186 C / 186 U  | Error messages/icons, destructive actions          |
| `--color-success` | 🟩 Bottle Glass   | `#33663D` | 50, 0, 40, 60 | 2427 C / 2427 U | Success messages/icons, appropriate controls/data; not selection/progress fills |
| `--color-link`    | 🟦 Painter's Tape   | `#007CA6` | 100, 30, 10, 10| 3135 C / 3135 U | Links, info text/icons, purposeful data |

**Print status:** This is the single process-color reference table. Existing CMYK numbers are provisional and unprofiled, not approved RGB-to-CMYK conversions or press-ready recipes. Canvas process values conflict with an older instruction table; neither recipe is resolved by `tokens/tokens.json5`. Do not select a paper/process recipe from those percentages. Confirm stock, output ICC profile, and printer conversion, then approve physical proofs on the actual stock before production. Canvas/Plaster may be represented by the paper itself; do not infer that their screen hex values mandate an ink coverage.

## Selected state

| Token | Name | Hex | Use |
| ----- | ---- | --- | --- |
| `--color-surface-selected` | Peach | `#FFE4D6` | Selected card or row on Plaster |

A selected card is Peach, with the checked Traffic Cone checkbox or radio carrying the state so it never rests on color alone. It does not change on hover. Iron text on Peach passes AA. Tables keep the rule in `components/tables.md`: no tinted row, only the checkbox.

## Hover states

Hover colors are generated with `color-mix(in oklab, base, black 10%)` — mixing 10% black in OKLab, not reducing relative luminance by exactly 10%. **Traffic Cone is the exception: it mixes 10% white.** Iron text on it goes from 4.5443:1 to 5.1695:1 on hover. Mixing black would drop it to 3.50:1, below AA. Hover values live in `tokens/tokens.json5` as `color-mix()` expressions; do not recompute hex.

| Token | Name | Hex | Base | Use |
| ----- | ---- | --- | ---- | --- |
| `--color-background-hover` | Canvas hover | — | Canvas | Page/subtle surface hover |
| `--color-surface-hover` | Plaster hover | — | Plaster | Card/surface hover |
| `--color-foreground-hover` | Iron hover | — | Iron | Text/structural hover |
| `--color-primary-hover` | Traffic Cone hover | — | Traffic Cone | Primary button hover |
| `--color-warning-hover` | Hard Hat hover | — | Hard Hat | Warning button hover |
| `--color-error-hover` | Toolbox hover | — | Toolbox | Destructive button hover |
| `--color-success-hover` | Bottle Glass hover | — | Bottle Glass | Success button hover |
| `--color-link-hover` | Painter's Tape hover | — | Painter's Tape | Link/info hover |

**On spot references.** Coated and uncoated are the same ink on different paper — the number is shared, the appearance is not. Uncoated stock absorbs ink, so every colour returns lighter, duller, and slightly greyed. These pairs are the correct references to hand a printer, but they are not a guarantee of matched appearance across stocks. **Proof on the actual stock before production.** Traffic Cone is the one to watch: saturated orange dulls hardest on uncoated, and if 158 U proofs too flat, the fix is a deliberately hotter ink for uncoated applications, not a change to the digital token. Spot inks matter only where you are printing spot — business cards, signage, vehicle wrap, embroidery. For process printing, treat the table above as provisional reference only; obtain a profile-specific conversion and proof before production.
---
## Accessible variants (opt-in, never defaults)
**These are not default colors.** Never set them as a starting color for text, links, icons or focus, and never put them in templates, themes, component defaults, global styles or editor color settings. The brand color is always the default; opt in to a variant one context at a time, only where the conditions below are met. The one automatic switch is `prefers-contrast: more`, when the person has asked for it (`rules/accessibility.md` › Higher contrast on request).

Opt-in darker steps of the three brand colors that fail contrast on light surfaces. The brand colors stay the default everywhere; reach for a variant only where a context requires AA (product UI, forms, legal and compliance copy) and the brand color fails it. Toolbox and Bottle Glass already pass on Canvas and Plaster and have no variant.

| Token | Name | Hex | Base | Canvas | Plaster |
| ----- | ---- | --- | ---- | ------ | ------- |
| `--color-primary-accessible` | Traffic Cone accessible | `#B6500D` | Traffic Cone | 4.5289:1 | 5.0697:1 |
| `--color-warning-accessible` | Hard Hat accessible | `#986401` | Hard Hat | 4.5113:1 | 5.0500:1 |
| `--color-link-accessible` | Painter's Tape accessible | `#0077A0` | Painter's Tape | 4.5244:1 | 5.0647:1 |
| `--color-link-accessible-hover` | Painter's Tape accessible hover | — | `--color-link-accessible` | 5.6626:1 | 6.3388:1 |

**Use as sets, never mixed.** The default set is Traffic Cone, Hard Hat, Painter's Tape and their hover tokens. The accessible set is `--color-primary-accessible`, `--color-warning-accessible`, `--color-link-accessible` and `--color-link-accessible-hover`. A context (one page, email, screen or document) uses one set or the other. When a context opts in, switch every text, icon and focus use of those three colors in it to the accessible set; never pair an accessible token with a default token from the other set in the same context (for example, an accessible link with a default Traffic Cone focus ring, or an accessible link that hovers to `--color-link-hover`). Iron, Canvas, Plaster, Toolbox and Bottle Glass have no variant and belong to both sets. Fills stay brand colors in both sets: buttons keep Traffic Cone with Iron text.

- **Use:** text, icons and focus rings on Canvas or Plaster where the brand color fails the required ratio (4.5:1 text, 3:1 icons and focus).
- **Never:** fills, buttons, chart data, decoration, print, or on Iron (about 2.7:1). Buttons keep Traffic Cone with Iron text (4.5443:1).
- **Meaning:** a variant carries its base color's role. Warning text or icons in `--color-warning-accessible` still pair with the triangle and a label; links in `--color-link-accessible` are still underlined.
- **Hover:** accessible links hover to `--color-link-accessible-hover` (`color-mix(in oklab, var(--color-link-accessible), black 10%)`, 5.6626:1 on Canvas), never to the default `--color-link-hover`. The other variants are not interactive fills and have no hover token.
- **Copper stays retired.** `--color-primary-accessible` is close to the retired Copper `#B34700` but is not a primary color: it never fills a button or carries a CTA.
---
## Contrast ratios (WCAG AA minimum: 4.5:1 normal text, 3:1 large text and non-text UI)
| Foreground         | Background         | Ratio  | Use                                                                                                 |
| ------------------ | ------------------ | ------ | --------------------------------------------------------------------------------------------------- |
| Iron `#232F36` | Canvas `#F7F1ED` | 12.2506:1 | Body text — passes AAA                                                                              |
| Iron `#232F36`     | Plaster `#FFFFFF`  | 13.7135:1 | Body text on cards/surfaces — passes AAA                                                            |
| Canvas `#F7F1ED` | Traffic Cone `#EF6F1A`     | 2.6958:1 | Fails WCAG AA at all sizes — do not use.                                                            |
| Iron `#232F36`     | Traffic Cone `#EF6F1A`     | 4.5443:1 | Passes AA. Use Iron for all text on Traffic Cone surfaces.                                              |
| Iron `#232F36`     | Hard Hat `#FEB11C` | 7.5227:1  | Dark text on warning badge — passes AAA                                                             |
| Canvas `#F7F1ED` | Toolbox `#C8102E`  | 5.2557:1  | Canvas text on permitted error control/data fills — passes AA; not toast bodies                                                               |
| Canvas `#F7F1ED` | Bottle Glass `#33663D`   | 6.0346:1 | Canvas text on permitted success control/data fills — passes AA; not toast bodies                                                              |
| Canvas `#F7F1ED` | Iron `#232F36`     | 12.2506:1 | Canvas text on Iron surfaces — passes AAA                                                            |
| Plaster `#FFFFFF` | Iron `#232F36`     | 13.7135:1 | Plaster text, mark and icons on Iron surfaces — passes AAA |
| Painter's Tape `#007CA6`   | Canvas `#F7F1ED` | 4.2312:1  | Link text on background — fails WCAG AA (needs 4.5:1)                                                                 |
| Toolbox `#C8102E` | Plaster `#FFFFFF` | 5.8833:1 | Error icon — meets 3:1 graphical floor |
| Bottle Glass `#33663D` | Plaster `#FFFFFF` | 6.7552:1 | Success icon — meets 3:1 graphical floor |
| Painter’s Tape `#007CA6` | Plaster `#FFFFFF` | 4.7365:1 | Info icon — meets 3:1 graphical floor |
| Hard Hat `#FEB11C` | Plaster `#FFFFFF` | 1.8229:1 | Warning icon — fails 3:1; retain yellow, triangle + label; not an AA pass |
| Hard Hat `#FEB11C` | Canvas `#F7F1ED` | 1.6285:1 | Warning icon — fails 3:1; palette limitation remains |
---
## Usage rules per token
### `--color-background` 📜 Canvas `#F7F1ED`
- Default background for all surfaces: website, app, documents, presentations.
- Never use pure white (`#FFFFFF`) as the global background — Canvas is the ground.
### `--color-surface` ⬜️ Plaster `#FFFFFF`
- Use for elevated cards, floating navigation, isolated panels, and popovers.
- Because drop shadows and borders are banned on these components, Plaster separates from Canvas purely through its stark brightness and typographic structure.
### `--color-foreground` ⬛️ Iron `#232F36`
- All body text, headings, labels, metadata.
- Used for explicitly specified functional control boundaries, nonsemantic utility icons, and completed-progress fills. Never add layout divider rules, heading rules, or table gridlines. Semantic status icons retain their meaning-scoped colors even when noninteractive. Focus rings use Traffic Cone; see the contrast limitation above.
- The single darkest tone in the system — do not introduce black (`#000000`).

### `--color-primary` 🟧 Traffic Cone `#EF6F1A`
- Primary CTA buttons, all checkbox/radio/selection-chip indicator paint, focus rings, and display/key-data highlights or purposeful chart categories. Normal-size active nav text stays Iron with weight/underline/`aria-current`, not Traffic Cone.
- Use orange for primary actions, selection controls, and focus. Repetition is allowed when it serves the interaction. Keep one dominant CTA per section; supporting controls should not compete with it. Orange in charts follows its assigned data role. Never use it as decoration.
- **Text on Traffic Cone:** Use Iron (`#232F36`) only (4.5443:1, passes AA). Canvas on Traffic Cone fails at all sizes (2.6958:1) and is not permitted.
- Do not use for links — that role belongs to Painter's Tape.
### `--color-warning` 🟨 Hard Hat `#FEB11C`
- Warning message text, labels, yellow warning icons (triangle + label), appropriate functional warning controls, and purposeful data. Hard Hat icons on Plaster are 1.8229:1 and on Canvas 1.6285:1, below the 3:1 graphical floor; retain yellow with triangle + label, document the limitation, and do not darken the Hard Hat swatch or claim AA for it; where a context requires AA, opt in to `--color-warning-accessible` for that context (not a default). Toolbox, Bottle Glass, and Painter’s Tape icons on Plaster meet 3:1; check each actual surface. Shape and label do not fix contrast.
- Text on Hard Hat should always be Iron (`#232F36`) — never white.
- Never rely on Hard Hat versus Toolbox or Bottle Glass alone to distinguish meanings; categorical data needs legends or direct labels and non-color cues.
### `--color-error` 🟥 Toolbox `#C8102E`
- Error message text, red error icons (octagon + label), destructive actions, form validation errors, failed-state messages, and purposeful data. Error toast bodies use Plaster with Iron text, not Toolbox fill.
- Text on Toolbox should always be Canvas (`#F7F1ED`).
- Should always be accompanied by an error label — never color alone.
### `--color-success` 🟩 Bottle Glass `#33663D`
- Success message text, green success icons (circle + label), confirmations, appropriate success controls, and purposeful data. Completed progress uses Iron, while checkbox/radio/selection-chip indicators use Traffic Cone. Classify the underlying control as an action even when its indicator displays selection state. Success toast bodies use Plaster with Iron text, not Bottle Glass fill.
- Text on permitted Bottle Glass control/data fills remains Canvas (`#F7F1ED`) — 6.0346:1, passes AA. This is not a toast-background exception; semantic success icons use Bottle Glass on a contrasting light surface.
- Should always be accompanied by a success label — never color alone.
- The approved spot references are 2427 C / 2427 U. Screen and printed color are not interchangeable; proof the actual stock.
### `--color-primary` as text (Traffic Cone highlight)
- Traffic Cone on Canvas: 2.6958:1 — fails WCAG AA at all sizes. Not permitted for body text.
- **Exception:** Use as a display/hero text accent only (24px+), as an existing brand exception, not a WCAG pass (Canvas pairing remains 2.6958:1 even at display size). Never use for body copy, captions, or UI text. Where orange text must pass AA, opt in to `--color-primary-accessible` for that context (not a default) (4.5289:1 on Canvas), which is not limited to display sizes.
- On Plaster: 3.0177:1 — passes AA only for large text (18pt regular / 14pt bold); keep the documented display-only restriction.
- On permitted Iron surfaces: Traffic Cone text is 4.5443:1 (AA). All text on Traffic Cone buttons remains Iron.
- **CSS class:** `.text-primary` — applies Traffic Cone color. Use on headings and display text only.

- **Static layouts:** To emphasize words or a key number in a presentation, print piece or PDF, use Iron text on a Traffic Cone highlight (4.5443:1, AA), not orange text. Use once per slide or page.

### `--color-link` 🟦 Painter's Tape `#007CA6`
- Ordinary link/info usage is text fill: underlined = link; not underlined = info (“Info,” “Note,” “Tip”). Info status icons use Painter’s Tape. Approved information exports retain blue grounds and opaque white glyphs; host `color` does not recolor an external SVG. Status props select meaning independently of the filename; runtime recoloring requires inline per-layer canonical-token styling, not a combined mask. Feedback/data exceptions below do not change the text default.
- Never used as an ordinary button fill, layout background, or decorative element. Informational feedback toasts use Plaster with Iron text; their information icon uses Painter’s Tape ([toasts](../../components/toast.md)), never a blue normal-text toast fill.
- **Exception — data visualization:** Painter’s Tape may appear alongside Traffic Cone and other canonical palette colors for purposeful categories with legends or direct labels and non-color cues, not color alone. Supply/demand maps and charts retain Tape for worker availability or labor supply and Cone for job openings. Verify text and graphical contrast on the actual surface; UI message roles do not create a data-palette ban.
- If a non-Skillit dark surface is unavoidable: use Canvas underlined text instead.
---
## CSS custom properties (copy-paste ready)
```css
:root {
  --color-background: #F7F1ED;
  --color-surface: #FFFFFF;
  --color-foreground: #232F36;
  --color-primary: #EF6F1A;
  --color-warning: #FEB11C;
  --color-error: #C8102E;
  --color-success: #33663D;
  --color-link: #007CA6;

  /* accessible variants — opt-in only, never defaults; use per context where AA is required */
  --color-primary-accessible: #B6500D;
  --color-warning-accessible: #986401;
  --color-link-accessible: #0077A0;
  --color-link-accessible-hover: color-mix(in oklab, var(--color-link-accessible), black 10%);
  /* sets: a context uses the default set or the accessible set, never a mix */

  --color-surface-selected: #FFE4D6;

  --color-background-hover: color-mix(in oklab, var(--color-background), black 10%);
  --color-surface-hover: color-mix(in oklab, var(--color-surface), black 10%);
  --color-foreground-hover: color-mix(in oklab, var(--color-foreground), black 10%);
  --color-primary-hover: color-mix(in oklab, var(--color-primary), white 10%);
  --color-warning-hover: color-mix(in oklab, var(--color-warning), black 10%);
  --color-error-hover: color-mix(in oklab, var(--color-error), black 10%);
  --color-success-hover: color-mix(in oklab, var(--color-success), black 10%);
  --color-link-hover: color-mix(in oklab, var(--color-link), black 10%);
}
```
---
## What is not a color token
These colors exist in the project’s research history but are NOT active tokens. Do not use them:
| Color                    | Hex       | Why retired                                         |
| ------------------------ | --------- | --------------------------------------------------- |
| Signal Orange (old site) | `#FF5733` | Legacy — retired                    |
| Old brand orange         | `#FF6F31` | Legacy — retired                    |
| Previously proposed orange | `#F97316` | Considered but not selected                         |
| Copper (old primary)     | `#B34700` | Replaced by Traffic Cone — too muted for approved direction |
| Brick (old error)        | `#9C363D` | Replaced by Toolbox — approved `#C8102E`            |
| Ridgid                   | `#D64500` | Brand name retired                                  |
| Clay                     | `#B76E4A` | Fails contrast — dropped                            |
| Bottle Glass Green (old)       | `#4F6B4E` | Fails contrast — dropped; replaced by `#33663D`     |
| John Deere Green         | `#367C2B` | Former success value — retired 2026-08-23. Byte-identical to an actively enforced equipment mark; also the palette's thinnest contrast at 4.6039:1. |
| Near-miss Iron           | `#233136` | Two steps off Iron in green; typically an eyedropper or color-picker miss. Enter `#232F36` exactly. |
| Near-miss Painter's Tape | `#007EA8` | Two steps off Painter's Tape. Enter `#007CA6`, or opt in to `#0077A0` only where the accessible variant applies. |
