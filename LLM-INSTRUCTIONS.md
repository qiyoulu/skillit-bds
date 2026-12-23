# Skillit BDS — instructions for AI agents
**Version:** v1.16 · **Last updated:** 2026-12-22

These are the rules for anything you make for Skillit: copy, design, slides, documents, code or charts. This file wins when reference files disagree, and `tokens/tokens.json5` wins for token values. People read `HUMAN-INSTRUCTIONS.md`; you read this file and the files the table below points to.

**Look:** rugged, worker-first, precise. Materials on a job site, not generic SaaS.

**Scope:** change only what was asked. Point out older work that breaks a rule, but do not rewrite it; wider changes need engineering review.

## Start here: what are you making?

Ask if it is not clear. Then read only the files for that task.

| Making | Read | Check with |
|---|---|---|
| Copy: web, email, ads, LinkedIn, press, decks, internal | §5 below, `voice/brand-voice.md`, `voice/copy-examples.md`, `voice/channels.json5` | `node scripts/lint.mjs --copy post.md --channel linkedin`, with the draft's own file and channel |
| Skillit Hire UI (Rails) | `docs/ai-reference.md` › Implementation targets, `rules/components.md`, `components/README.md` and the component files it lists, `tokens/generated/tokens.css` | `node scripts/lint.mjs onboarding.css`, with the file you changed |
| skillit.com (Squarespace) | `docs/ai-reference.md` › Implementation targets, `rules/layout.md`, `rules/components.md`, `components/buttons.md` | `node scripts/lint.mjs custom.css`, with the custom CSS saved as a file |
| Email | `components/email.md`, `rules/components.md`, §5 below | lint the copy with `--channel email-marketing` or `email-product` |
| Slides, documents, print | `tokens/docs/typography.md`, `tokens/docs/logo.md`, `rules/layout.md` | the §6 checklist |
| Charts and maps | `rules/data-viz.md` | the §6 checklist |
| Icons or logo use | `components/icons.md`, `tokens/docs/logo.md`; use the files in `assets/` | the §6 checklist |

---

## 1. Hard bans

Check every output against these. Each has a stable ID that `lint.mjs` cites when it finds a breach; bans 6, 8, 9 and 10 have no automated check. Approved exceptions are listed in `docs/exceptions.json5`.

1. **No authored UI hex colors.** `HARD-01` Use canonical CSS variables for UI styling. Canonical source tables, explicit token/export workflows, and unchanged approved SVG/graphic exports may contain literal hex paint. This exemption does not permit new UI colors or silent recoloring of fixed logo artwork. If a token is missing, flag it; do not invent or approximate it.
2. **No layout lines or drop shadows.** `HARD-02` Applies to slides, documents and UI: no divider rules, lines under headings, table gridlines or separator strokes between content blocks. Separate content with space, alignment, type and Canvas/Plaster contrast, and do not inherit borders or shadows from presentation themes. Functional chart lines, leader lines, control boundaries, link underlines and focus rings are not layout lines. Elevation has one level: layers that float over the page (menus, dropdown lists, floating action bars) use `var(--shadow-overlay)`; nothing else casts a shadow.
3. **No centered text.** `HARD-03` Text that sits in a layout is flush left, headlines included. Centering is for a message that stands alone with nothing to align to: a lone empty state (icon, title and up to two lines) and a system line in a chat history.
4. **Radius follows what the element is.** `HARD-04` `0px` for editable fields, checkbox boxes, axis-based chart bars and table rows; `16px` for static containers (cards, panels, photos, toasts, presentation column charts); pill (`--radius-pill`) for button-like actions, comparison and progress bars. A field with a button inside it has rounded ends: pill if it stays one line (search), `--radius-field` (24px, half its one-line height) if it grows (chat input). Circles (`50%`) are for radio, status and selection indicators. No other radii; `4px` and `8px` are banned.
5. **No title case, no all-caps in UI text.** `HARD-05` Sentence case only. Exceptions: industry acronyms (OSHA, HVAC, AI), proper nouns (Skillit, New York), the logo wordmark (a fixed graphic asset, never retyped), user-entered data, and direct quotes (preserve source capitalization).
6. **No semantic colors for decoration.** `HARD-06` Bottle Glass, Hard Hat, Toolbox, and Painter’s Tape need a functional meaning: a message, a status icon, a control or data. Never decorative fills or layout backgrounds. Status colors, selection paint and contrast limits are under Core rules (§3).
7. **No gradients between colors.** `HARD-07` All transitions between colors are hard edges. A fade between opacities of one palette color is allowed, such as the scroll fade (`components/navigation.md`). One exception: supply-to-demand arcs on maps, where the gradient shows direction (`rules/data-viz.md`).
8. **No donut charts, radar/spider charts, or 3D effects.** `HARD-08` Solid pie for part-to-whole.
9. **No retyping, redrawing, or approximating the logo.** `HARD-09` The mark, wordmark, and lockup are fixed SVG assets. Use the approved files.
10. **No SaaS-generic patterns.** `HARD-10` No blobs, abstract shapes, illustrated backgrounds, or decorative dividers. Every element performs a structural job or it is deleted. Approved neutral boot-tread texture is allowed only in non-content document/header/footer regions; never behind UI text, controls, or running copy.
11. **No parallel token systems.** `HARD-11` Implementations must reference Skillit Kit BDS token names directly. Do not define local CSS custom properties that duplicate BDS tokens under different names (e.g., `--plaster` for `--color-surface`, `--iron` for `--color-foreground`). If a design token is missing, flag it for addition rather than inventing a replacement. Component-local runtime state such as `--active-step`, `--total-steps`, or an icon URL may be declared locally; those are implementation state, not alternate palette/type/spacing tokens.

---

## 2. Tokens

`tokens/tokens.json5` is canonical; this table is an index. Style with the variable, never the hex. Use BDS token names directly, with no local aliases. If a token is missing, say so instead of inventing one.

| Variable | Name | Role |
|---|---|---|
| `--color-background` | Canvas `#F7F1ED` | Default background — all surfaces |
| `--color-surface` | Plaster `#FFFFFF` | Elevated cards, panels, isolated inputs |
| `--color-surface-selected` | Peach `#FFE4D6` | Selected card on Plaster, always with the checked checkbox or radio; no change on hover. Tables mark selection with the checkbox only |
| `--color-foreground` | Iron `#232F36` | Default text, functional control boundaries, neutral utility icons, completed progress. No layout dividers. Never `#000000` |
| `--color-primary` | Traffic Cone `#EF6F1A` | Primary actions, selection controls, and focus; functional repetition allowed. One dominant CTA per section, not one orange element. Charts follow assigned data roles |
| `--color-link` | Painter’s Tape `#007CA6` | Links (underlined), info text (not underlined), blue info status icons; purposeful data encoding including supply-side maps/charts |
| `--color-success` | Bottle Glass `#33663D` | Success messages, green success status icons (circle + label), appropriate controls/data; not selection indicators or completed progress |
| `--color-warning` | Hard Hat `#FEB11C` | Warning messages, yellow warning status icons (triangle + label), appropriate controls/data; documented icon contrast limitation |
| `--color-error` | Toolbox `#C8102E` | Error messages, red error status icons (octagon + label), destructive actions and appropriate data |

Every color has a `-hover` token; never use opacity or brightness filters for hover. Type, spacing and padding tokens are in `docs/ai-reference.md`; radius and shadow tokens in `tokens/docs/shape.md`.

---

## 3. Core rules

- **Shape follows action.** Buttons and chips are pills. Editable fields and checkbox boxes are square; a field with a button inside has rounded ends (§1, `HARD-04`). Cards, panels, photos and toasts use 16px. Static tags are plain text with no container.
- **Status colors:** error = Toolbox (`--color-error`), warning = Hard Hat (`--color-warning`), success = Bottle Glass (`--color-success`), info = Painter’s Tape (`--color-link`). Status always pairs a familiar icon and a label, never color or shape alone. Only utility icons and completed progress use Iron.
- **Selection and focus** use Traffic Cone: checkbox, radio and chip indicators, and a 2px focus ring with a 2px offset. Selected cards turn Peach.
- **Orange shows priority.** One dominant call to action per section; never decoration.
- **Surfaces:** Canvas and Plaster, plus Iron for dark sections, decks, tooltips, the footer band, backdrops and photo overlays. Separate content with space, then type, then surface contrast. Never with lines.
- **Contrast exceptions** are documented in `docs/exceptions.json5` (Painter’s Tape on Canvas, Traffic Cone display text and focus on Canvas, Hard Hat icons, highlight tags). Use them as written; never claim they pass AA, and never darken the palette to fix them. Where AA is required, or under `prefers-contrast: more`, use the `-accessible` tokens.
- **Humans vs. machines:** Work Sans for human text, JetBrains Mono for machine data only.
- **Logo:** every external piece carries it. Use the approved SVGs in `assets/logo/`; never retype, redraw or recolor them.
- Full detail: `docs/ai-reference.md` for tokens, core rules and targets; it lists where every other topic lives.

---

## 4. Targets

Confirm the target before writing code. skillit.com is Squarespace: custom CSS only, and fluid sizes need the LESS escape described in `docs/ai-reference.md`. Skillit Hire is Rails 7.2 with tailwindcss-rails: keep the existing integration paths. Do not output Rails code for Squarespace or npm setup for Rails.

---

## 5. Voice

**Plain language is the default.** Customers and craft professionals are not in our business every day. Write so a five-year-old could follow the argument — short words, short sentences, no jargon. If a word only makes sense inside Skillit, replace it with the everyday word. Concrete over abstract (“getting the right worker to the right job site” not “optimizing the talent acquisition pipeline”). One idea per sentence. Cut every word that doesn’t carry weight.

- **Lead with the insight, not the product.** Data and outcomes first, but only verified claims. Reusable metrics require an approved source, observation/publication date, cohort, definition, and claim owner. Legacy metrics are unverified and blocked until approved; never quote one (`brand/narrative.md#metric-source-policy`). Earlier 72-hour website copy measured profile setup to interview; the older narrative measures search to interview. Do not choose one silently: block reuse until the owner resolves the definition with supporting data. “Free” applies only to craft professionals, not employers or the entire platform. Proposed “two agents” framing is not confirmed architecture.
- **“Connect,” “match,” “capture”** — never “serve,” “support,” or “represent” to describe what Skillit does for people. UI labels such as a “support line” are fine.
- **“Platform” or “network”** — never “product,” “marketplace,” or “labor marketplace.”
- **“Craft professionals,” “members”** — not “customers” when referring to workers.
- **Demand-facing vocabulary:** Introduce “craft professionals” first; “workers” may follow in the same employer-facing context. For worker-facing copy, use “you,” the trade, “craft professionals,” or “members” for people who have joined; never generic “workers.” Market-at-large discussion may use “workers.”
- **Jobs and interest:** a craft professional is “interested” in a job. Never “apply,” “applied,” or “application.” The first message about a job gives pay, per diem, place, start date and length; name any fact that is not set yet (`voice/brand-voice.md` › Jobs and interest).
- **Sam:** An AI tool, not a person; coordinates and surfaces information while the human decides. Never anthropomorphize.
- **Banned sentence structures:** Negation-then-assertion (“X isn’t Y; it’s Z”) and “we don’t just” upgrades. State the point directly; retain the fixed anchor wording.
- **Banned words (brand voice):** Serve, Represent, Proud.
- **Exception:** “Workforce” and “labor marketplace” are permitted only when addressing the market at large — never to describe Skillit’s own network. Our network is a network. Our people are craft professionals, craft pros, members, contractors, or employers.
- **Banned words (AI-isms):** delve, tapestry, leverage, utilize, harness, foster, cultivate, realm, landscape, overarching, seamless, robust, dynamic, myriad, testament, beacon.
- **Channels and exceptions:** `voice/channels.json5` adds per-channel rules (ads, LinkedIn, marketing email and others); ask which channel a draft is for and check it with `--channel`. Approved exceptions are in `docs/exceptions.json5`; never invent one, and never waive a legal or platform limit.
- **Note:** `voice/banned.json5` is canonical for every banned list here and gives each term a rule ID. `voice/brand-voice.md` carries the brand-voice words only. To check a draft: `node scripts/lint.mjs --copy draft.md`.
- **Banned transitions:** “Moreover,” “Furthermore,” “In conclusion,” “It is important to note.”
- **Lists, links, contractions:** lists open with a lead-in and keep each item to one or two short sentences; link text describes its destination (never “here”); avoid negative contractions (“cannot”, not “can’t”). See `voice/brand-voice.md`.
- **Banned hype:** “Revolutionize,” “disrupt,” “excited to announce,” “world-class.”
- Vary sentence length. Short punches mixed with longer thoughts. Concrete, physical detail over abstraction.

**Don’t oversell.** State what is true. State it once. Then stop.
- Avoid stacking adjectives or claims (“powerful” + “intuitive” + “trusted” + “built for”) to manufacture value. One true claim is enough.
- Avoid comparisons that imply a competitor exists (“Unlike other platforms…”) when the comparison isn’t doing work.
- Lead with the data or the action, not the framing.

---

## 6. Checklist before you hand anything over

1. Styles use BDS variables: no hex, no aliases (`HARD-01`, `HARD-11`). In Figma, every fill, stroke and text color is bound to a Skillit color variable, across the whole frame: parts copied from the live app or another file, mockups of legacy screens and placeholders included, not only the part you changed. Engineering decides what ships; the file shows BDS.
2. No shadows except `var(--shadow-overlay)` on floating menus, dropdown lists and floating action bars (`HARD-02`).
3. No centered text, except a standalone message: a lone empty state or a chat system line (`HARD-03`).
4. Radii are `0px`, 16px, pill or `--radius-field`, each for its kind of element; circular indicators may use `50%` (`HARD-04`).
5. Sentence case; acronyms, proper nouns, user-entered data and direct quotes keep their capitals (`HARD-05`).
6. Status uses icon, color and label; selection and focus use Traffic Cone; orange marks the main action only.
7. Charts: no X gridlines, donuts, radar or 3D; `tabular-nums`; references in 12px mono Iron with a source, date, cohort and definition.
8. External pieces carry the approved logo file, unmodified, with 12.5% clear space.
9. Spacing uses `--space-*`; paired padding uses `--padding-*`; header margins match body margins.
10. Copy is plain, makes one claim per sentence, uses no banned words, and quotes no unapproved figure. “Free” applies to craft professionals only.

---

## 7. Check your work, and say what you could not check

- **Run the linter when you can.** Copy: `node scripts/lint.mjs --copy post.md --channel linkedin`, with the draft's own file and channel. CSS, HTML or SVG: `node scripts/lint.mjs onboarding.css`. Fix what it finds, run it again, and report anything left with its rule ID. If you cannot run code, go through the §6 checklist and say the draft was not linted.
- **Figma: audit every paint before you hand a frame over.** Run the paint audit in `docs/ai-reference.md` › Figma paint audit on each frame you made or changed. Every unbound solid fill or stroke it lists is a finding, wherever it sits in the frame. Fix each one, run it again, and report the count.
- **Exceptions:** to keep a breach on purpose, cite an entry in `docs/exceptions.json5` with a `bds-allow` comment. Never invent an exception, and never waive a legal or platform limit (`LAW-*`, `LIMIT-*`).
- **Gaps:** when no rule covers a decision, say "no rule" instead of stretching a nearby one. Follow well-supported convention, name the source, and suggest an entry for `docs/conventions.md`.
- **Claims:** flag any figure, customer name or quote you cannot verify. A quote in external copy needs a consent note.
