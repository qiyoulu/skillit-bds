# Typography Tokens — Skillit Kit BDS
**Canonical source:** `tokens/tokens.json5` (machine-readable). This file is the human-readable spec; never add a token here without adding it there.
---
## Rules before you use this file
- Use only Work Sans for human text. Never substitute with system fonts, other Google Fonts, or unlicensed alternatives.
- JetBrains Mono is the only approved monospace — metadata, IDs, data, and code only, never running copy.
- Pair both typefaces intentionally at the same tier size (1:1 font size), not equal x-height. Current Google Fonts files measure Work Sans x-height 0.50em and JetBrains Mono 0.55em; Work Sans cap height is 0.66em. Font files measured: [Work Sans](https://raw.githubusercontent.com/google/fonts/main/ofl/worksans/WorkSans%5Bwght%5D.ttf) and [JetBrains Mono](https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf); remeasure if the deployed files differ.
- All sizes are in `rem` (base 16px). Never use `px` for type — it breaks accessibility scaling.
- All text should be sentence-case. No title case in UI. No ALL CAPS in authored text except the exceptions below.
- **Exceptions to sentence case:**
  - **Acronyms:** ALL CAPS (OSHA, HVAC, AI, BLS, PTO).
  - **Proper nouns:** Proper Case (New York, Skillit, JustWorks).
  - **User-entered and verbatim quoted content:** Preserve supplied capitalization.
  - **Fixed wordmark:** Preserve the approved artwork.
- **Running-copy minimum:** `1rem` (16px), held on mobile. Functional labels, tags, badges, captions, and machine metadata may use Text-0.75x (`0.75rem` / 12px), never running copy; no text below 12px.
---
## Typefaces
### Work Sans
- **Source:** Google Fonts CDN (zero-config)
- **CDN link:** `https://fonts.googleapis.com/css2?family=Work Sans:wght@100..900&family=JetBrains+Mono:wght@100..800&display=swap`
- **CSS variable:** `--font-primary: 'Work Sans', sans-serif;`
- **Use:** Headings, subheadings, body copy, bylines, buttons, labels.
---
### JetBrains Mono
- **Source:** Google Fonts CDN (zero-config)
- **CSS variable:** `--font-mono: 'JetBrains Mono', monospace;`
- **Use:** Metadata, IDs, data, code blocks, timestamps, captions, footnotes, references.
- **Weights:** 100, 200, 300, 400, 500, 600, 700, 800 (variable font).
- **Scaling:** Use at 100% of the tier size. This is an intentional equal-size brand choice, not a claim of matching x-height.
---
## The Typographic Algorithm
The typography system is consistently derived and infinitely scalable. Levels are named objectively by their pixel size. Both Work Sans and JetBrains Mono use the same scale — their font sizes match at every tier by choice, while their font metrics differ.

The scale is built on a 16px baseline: `16 → 24 → 32 → 48 → 64 → 96 → 128`.

Use only the defined tiers and their canonical weights below. Above Text-8x, only the static display tiers below exist, and only for static layouts. Do not extrapolate any other token.
---
## The Scale (both typefaces)

| Level | Token | px (screen) | rem (web) | pt (print) | Base Weight | Bolded | Line height | Tracking |
|---|---|---|---|---|---|---|---|---|
| **Text-8x** | `--text-8x` | 128px | 8rem | 80pt | Bold (700) | 900 | 0.80 | -6% |
| **Text-6x** | `--text-6x` | 96px | 6rem | 60pt | 650 | **850** | 0.90 | -5% |
| **Text-4x** | `--text-4x` | 64px | 4rem | 40pt | 600 | 800 | 1.00 | -4% |
| **Text-3x** | `--text-3x` | 48px | 3rem | 30pt | 550 | **750** | 1.10 | -3% |
| **Text-2x** | `--text-2x` | 32px | 2rem | 20pt | 500 | 700 | 1.20 | -2% |
| **Text-1.5x** | `--text-1.5x` | 24px | 1.5rem | 15pt | 450 | **650** | 1.30 | -1% |
| **Text-1x** | `--text-1x` | 16px | 1rem | 10pt | 400 | 600 | 1.40 | 0% |
| **Text-0.75x** | `--text-0.75x` | 12px | 0.75rem | 9pt | 400 | 600 | 1.40 | 0% |

### When to use Text-8x

Use the 8x tier sparingly: homepage and landing page hero headlines, section titles on long pages where the section fills the viewport, and the main headline of a campaign page. Never for body copy, subheadings, buttons, labels or fields, text that wraps past two lines at desktop width, or anything below the fold that competes with the hero. If 128px appears more than twice on a page, step secondary emphasis down to Text-6x (96px) or Text-4x (64px).

### Static display tiers

For fixed-format layouts only: presentations, print, posters and PDFs. Never for websites, apps or email, which must reflow. These tiers continue the scale (`128 → 192 → 256 → 384 → 512 → 768`), use the same weights, leading and tracking as Text-8x, are Work Sans only, and have no small-viewport variants.

| Level | Token | px | rem | pt | Base Weight | Bolded | Line height | Tracking |
|---|---|---|---|---|---|---|---|---|
| **Text-48x** | `--text-48x` | 768px | 48rem | 480pt | Bold (700) | 900 | 0.80 | -6% |
| **Text-32x** | `--text-32x` | 512px | 32rem | 320pt | Bold (700) | 900 | 0.80 | -6% |
| **Text-24x** | `--text-24x` | 384px | 24rem | 240pt | Bold (700) | 900 | 0.80 | -6% |
| **Text-16x** | `--text-16x` | 256px | 16rem | 160pt | Bold (700) | 900 | 0.80 | -6% |
| **Text-12x** | `--text-12x` | 192px | 12rem | 120pt | Bold (700) | 900 | 0.80 | -6% |

Use one per slide or page, for the single most important word or number.

## Sizing print files
**Points and pixels.** A screen pixel is 1/96 inch and a point is 1/72 inch, so 16px on screen and 12pt on paper are the same physical size. Print uses its own, slightly smaller scale: 10pt body, and every larger tier in proportion to it (Text-2x is 20pt). Paper is sharper and held closer than a screen, so 10pt reads comfortably. In Figma, set print artboards at **72px per inch**: PDF export maps 1px to 1pt, so the file prints at true size. Don't draw print artboards at 96px per inch to reuse screen sizes directly; the PDF would export a third too large.

**Two kinds of print, two ways to size:**
- **Read at hand distance** (business cards, documents, flyers, one-pagers): use the pt column, entered as px in a 72px-per-inch artboard. In Figma these are the `print/` styles (for example `print/1`, 10px). Text-0.75x print (9pt) is the minimum.
- **Read from a distance** (banners, table covers, posters, signage): size by viewing distance, not by conversion. Allow about 1 inch of letter height per 10 feet; trade-show material is read from 5–15 feet. Use the regular tier styles (including the static tiers) at whatever size meets that, and keep body text at 0.5 inch or larger.

**Print line heights.** Hand-held print sits on a 12pt baseline, so body and headings line up across columns. Weights and tracking stay the same as on screen.

| Tier | Size / line height |
|---|---|
| Text-0.75x | 9 / 12pt |
| Text-1x | 10 / 12pt |
| Text-1.5x | 15 / 18pt |
| Text-2x | 20 / 24pt |
| Text-3x | 30 / 36pt |
| Text-4x | 40 / 48pt |
| Text-6x | 60 / 72pt |
| Text-8x | 80 / 84pt |
| Text-12x | 120 / 96pt |
| Text-16x | 160 / 132pt |
| Text-24x | 240 / 192pt |
| Text-32x | 320 / 252pt |
| Text-48x | 480 / 384pt |

Text-1.5x steps by half a line (18pt), so set it in pairs of lines when columns must align.

**Business cards:** 3.5 × 2 in trim. Everything is Text-0.75x print (9pt, 400) with the name bolded (600), matching bylines and quote attributions. Add 0.5–1pt on uncoated stock only if a proof reads weak.

**Large-format reference (33 × 81 in retractable banner):** headline Text-16x (256pt, about 3.5 in), stats Text-12x (192pt), card headings Text-6x, labels and body Text-4x (64pt, about 0.9 in).
---
## Small-viewport variants (confirmed against Figma)
Style names carry a `-s` suffix for small viewports in Figma (e.g., `Text-1s` = Text-1x at small viewports). In CSS, the suffix is `-sm` (e.g., `--text-1x-sm`), matching the breakpoint naming in the spacing tokens.

**Display tiers use the ×0.75 rule.** **Text-1x is the one exception — it is held at 16px.**

| Level | Desktop | Mobile | Leading |
|---|---|---|---|
| Text-8x | 128px | 96px (`Text-8s`) | 0.80 |
| Text-6x | 96px | 72px (`Text-6s`) | 0.90 |
| Text-4x | 64px | 48px (`Text-4s`) | 1.00 |
| Text-3x | 48px | 36px (`Text-3s`) | 1.10 |
| Text-2x | 32px | 24px (`Text-2s`) | 1.20 |
| Text-1.5x | 24px | 18px (`Text-1.5s`) | 1.30 |
| **Text-1x** | 16px | **16px — held** (`Text-1s`) | 1.40 |

**Why Text-1x does not scale.** Display type has no legibility floor — extreme scale is the brand's point, and ×0.75 serves it. Body copy does have a floor, and every reference system holds it: Material 3 keeps `bodyLarge` at 16sp while adapting display sizes across form factors; Apple keeps Body at 17pt while Large Title shifts. At the previous 12px, Skillit's mobile body sat below Material's `bodyMedium` (14sp), below Apple's Body (17pt), and below Tailwind's `text-base` (16px) — it was a caption size doing a body job. Two concrete consequences drove the change: iOS Safari auto-zooms any form input under 16px, which broke the signup flow; and the audience reads on job sites in direct sun, the same condition that already dictates solid-fill iconography.

Mobile sizes and print sizes are separate scales. Mobile body stays 16px and print body is 10pt; each is right for its own medium.

Sub-16px text on mobile is not available from the primary scale. Metadata, badges, and captions use the functional UI tokens.
---
## Functional type scale (UI)
These tokens cover UI surfaces (app, dashboard, labels, captions) where the primary hierarchy doesn't apply directly.

|| Token | Role | Size | Weight | Line height | Letter spacing |
||---|---|---|---|---|---|
|| `--text-0.75x` | Labels, tags, badges, captions — minimum size | `0.75rem` (12px) | 400, bolded 600 | 1.4 | `0` |
|| `--text-1x` | Default UI body, all running copy | `1rem` (16px) | 400 | 1.4 | `0` |
---
## CSS custom properties (copy-paste ready)
Logical decimal token names remain unchanged in prose. In CSS, escape each decimal point in declarations and `var()` references; JavaScript strings containing CSS need an additional backslash escape layer.
```css
/* Google Fonts import — add to <head> */
/* <link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@100..900&family=JetBrains+Mono:wght@100..800&display=swap" rel="stylesheet"> */
:root {
  /* Families */
  --font-primary:   'Work Sans', sans-serif;
  --font-mono:      'JetBrains Mono', monospace;
  /* Primary hierarchy — absolute size naming */
  /* Text-48x — static layouts only */
  --text-48x:               48rem;
  --text-48x-weight:        700;
  --text-48x-weight-bold:        900;
  --text-48x-leading:       0.80;
  --text-48x-tracking:      -0.06em;
  /* Text-32x — static layouts only */
  --text-32x:               32rem;
  --text-32x-weight:        700;
  --text-32x-weight-bold:        900;
  --text-32x-leading:       0.80;
  --text-32x-tracking:      -0.06em;
  /* Text-24x — static layouts only */
  --text-24x:               24rem;
  --text-24x-weight:        700;
  --text-24x-weight-bold:        900;
  --text-24x-leading:       0.80;
  --text-24x-tracking:      -0.06em;
  /* Text-16x — static layouts only */
  --text-16x:               16rem;
  --text-16x-weight:        700;
  --text-16x-weight-bold:        900;
  --text-16x-leading:       0.80;
  --text-16x-tracking:      -0.06em;
  /* Text-12x — static layouts only */
  --text-12x:               12rem;
  --text-12x-weight:        700;
  --text-12x-weight-bold:        900;
  --text-12x-leading:       0.80;
  --text-12x-tracking:      -0.06em;
  /* Text-8x */
  --text-8x:               8rem;
  --text-8x-weight:        700;
  --text-8x-weight-bold:   900;
  --text-8x-leading:       0.80;
  --text-8x-tracking:      -0.06em;
  --text-8x-print:         80pt;
  --text-8x-sm:            clamp(6rem, 5.17rem + 3.54vw, 8rem);
  /* Text-6x */
  --text-6x:               6rem;
  --text-6x-weight:        650;
  --text-6x-weight-bold:   850;
  --text-6x-leading:       0.90;
  --text-6x-tracking:      -0.05em;
  --text-6x-print:         60pt;
  --text-6x-sm:            clamp(4.5rem, 3.88rem + 2.65vw, 6rem);
  /* Text-4x */
  --text-4x:                4rem;
  --text-4x-weight:         600;
  --text-4x-weight-bold:    800;
  --text-4x-leading:        1.00;
  --text-4x-tracking:       -0.04em;
  --text-4x-print:          40pt;
  --text-4x-sm:             clamp(3rem, 2.59rem + 1.77vw, 4rem);
  /* Text-3x */
  --text-3x:                3rem;
  --text-3x-weight:         550;
  --text-3x-weight-bold:    750;
  --text-3x-leading:        1.10;
  --text-3x-tracking:       -0.03em;
  --text-3x-print:          30pt;
  --text-3x-sm:             clamp(2.25rem, 1.94rem + 1.33vw, 3rem);
  /* Text-2x */
  --text-2x:                2rem;
  --text-2x-weight:         500;
  --text-2x-weight-bold:    700;
  --text-2x-leading:        1.20;
  --text-2x-tracking:       -0.02em;
  --text-2x-print:          20pt;
  --text-2x-sm:             clamp(1.5rem, 1.29rem + 0.88vw, 2rem);
  /* Text-1.5x */
  --text-1\.5x:              1.5rem;
  --text-1\.5x-weight:       450;
  --text-1\.5x-weight-bold:  650;
  --text-1\.5x-leading:      1.30;
  --text-1\.5x-tracking:     -0.01em;
  --text-1\.5x-print:        15pt;
  --text-1\.5x-sm:           clamp(1.125rem, 0.97rem + 0.66vw, 1.5rem);
  /* Text-1x */
  --text-1x:                1rem;
  --text-1x-weight:         400;
  --text-1x-weight-bold:    600;
  --text-1x-leading:        1.40;
  --text-1x-tracking:       0em;
  --text-1x-print:          10pt;
  --text-1x-sm: 1rem;
  --text-0\.75x: 0.75rem;  /* Text-0.75x — functional labels, tags, badges, captions. 12px minimum. */
  --text-0\.75x-weight: 400;
  --text-0\.75x-weight-bold: 600;
  --text-0\.75x-leading: 1.40;
  --text-0\.75x-tracking: 0em;
  --text-0\.75x-print: 9pt;

  /* Button padding — canonical rem pairs, 0.5× vertical / 1× horizontal of the font size */
  --padding-0\.75x: 0.375rem 0.75rem; /* 6px / 12px — Text-0.75x (12px) */
  --padding-1x:    0.5rem 1rem;       /* 8px / 16px — Text-1x (16px) */
  --padding-1\.5x:  0.75rem 1.5rem;    /* 12px / 24px — Text-1.5x (24px) */
  --padding-2x:    1rem 2rem;         /* 16px / 32px — Text-2x (32px) */

  /* Variable Font Weights */
  --weight-regular:    400;
  --weight-medium:     500;
  --weight-semibold:   600;
  --weight-bold:       700;
  --weight-extrabold:  800;
  --weight-black:      900;
  /* Optical Balancing for Dark Backgrounds (halation compensation — approx. −25 units, adjust by eye) */
  --weight-regular-dark:    375;
  --weight-medium-dark:     475;
  --weight-semibold-dark:   575;
  --weight-bold-dark:       675;
  --weight-extrabold-dark:  775;
  --weight-black-dark:      875;
}
```
---
## Usage rules
### Primary hierarchy (marketing, digital, editorial, print)
- **Text-8x:** Hero headlines at massive scale.
- **Text-4x:** Standard headlines, campaign statements, large callouts.
- **Text-2x:** Section headings, page titles.
- **Text-1x:** All running copy, paragraph text.
### Functional UI scale (app, dashboard)
- **`--text-1x`:** Work Sans 400, bolded 600, unitless line height 1.4. Use the canonical tier weights and leading for larger sizes.
- Maximum line length for body: 70 characters (`max-width: var(--max-width-text)`).
### Variable Font & Optical Balancing
Work Sans is implemented as a variable font (`wght@100..900`).
- **Optical balancing:** Light text on Iron, such as the footer band, or on any other dark surface reads heavier than it is (halation). Subtract about 25 units of font weight: 375, 475, 575 and 675 (`--weight-regular-dark` to `--weight-bold-dark`). Adjust by eye; this is a heuristic, not a fixed rule.
- **Micro-interactions:** Use CSS transitions on the `font-weight` axis (e.g., `400` to `600`) for fluid hover states on navigation links and buttons, rather than abrupt jumps.
### Text-0.75x weights
- **400:** metadata, chart references and footnotes, and captions.
- **600:** static tags, other labels, and validation messages.
- **Bylines:** the name uses 600. Affiliation and other details use 400.
### Person names in UI
- **Bold (weight-bold of the tier)** when the name is the title of something you can open: a card, a list or table row, a search suggestion.
- **Regular** inside sentences, quotes, and activity lines ("Added Taheir B. to the pool").
- **Inboxes and message lists:** bold means unread. Read conversations show the name in regular weight.
- **Page titles** take the heading tier's weight (Text-2x, 500), not the bold.

### Monospace / metadata
- Use `--font-mono` for: timestamps, worker IDs, distances, file sizes, any numeric data string.
- Never use monospace for labels, body copy, or headings.
- Signals "machine data" vs. "human content" — a core visual distinction in the system.
### Italics & Emphasis
- **Emphasis:** Use italics strictly to highlight specific words within a sentence.
- **Titles of Works:** Use italics for book names, publications, and articles.
- **No Decorative Use:** Do not use italics for entire blocks of text (like blockquotes).
### Spacing & Indentation
To lock text into the rigid 8px/16px baseline grid, vertical spacing between text elements uses canonical `rem` tokens independently of the local font size; pixel equivalents assume a 16px root. Do not use local `em` margins for structural spacing. Optical cap-height trimming is the documented exception: `margin-top: calc((0.66 - var(--text-1x-leading)) * 0.5em)` gives -0.37em at Text-1x leading 1.4.

- **Paragraphs:** 16px (`--space-4`). The standard gap between paragraphs.
- **Text Lists:** `--space-2` (0.5rem / 8px at a 16px root), with the approved small-viewport `--space-1.5` (0.375rem / 6px) exception.
- **UI Lists:** 16px (`--space-4`). Interactive lists (like a feed of jobs in the app) use a wider gap to protect the 40px minimum touch target rule.

**Blockquotes**
- **Scope:** these rules apply to standalone quote cards. Inline evidence quotes in product UI use Text-1x for the quote and a Text-0.75x label in opaque Iron for attribution.
- **Container:** Place quotes inside a Plaster (`#FFFFFF`) card container with 16px border radius. It uses standard card padding.
- **Headshot sizing:** Lock headshots to 128px desktop / 64px mobile — never scale by font-size ratio. See `components/quote-cards.md`.
- **Typography:** Roman only. Do not italicize the entire quote (reserve italics for emphasis or titles of works).
- **Attribution:** Name in canonical Text-1x bolded weight (600), role/company/location in canonical Text-1x base weight (400), all full-opacity Iron. Traffic Cone is not permitted for 16px attribution.
- **Quote text:** canonical Text-1.5x (24px, 450, leading 1.3), at every length. There is no long-quote variant. See `components/quote-cards.md`.
- **Quotation marks:** no closing mark, and no opening mark inside the text. A card **without a headshot** carries one decorative opening mark at Text-3x (48px, 550), Iron, hanging in the left margin of the card so the quote's letters stay flush (see Hanging Punctuation below). A card with a headshot has no mark. See `components/quote-cards.md`.

### Typographic Punctuation
- **Smart Quotes:** Always use angled (smart) quotation marks (`“` `”`) and apostrophes (`’`). Never use straight (dumb) typewriter quotes (`"` `'`) in human-readable copy. Straight quotes are for code; angled quotes are for reading.
- **Hanging Punctuation (Optical Margin Alignment):** Because layouts are flush-left, opening quotation marks on the first line of a paragraph or pull quote must hang *outside* the bounding box. This ensures the first letters of every line form a perfectly flush vertical grid line. Do not hang bullets or list numbers.

### Widows and Orphans
- **The Rule:** Never leave a single word alone on the last line of a paragraph or headline. They create visual holes that break the structural mass of the text block and severely damage readability and scannability.
- **Manual Tracking Adjustment (Primary Fix):** To fix widows and orphans on static or editorial surfaces, adjust the tracking (letter-spacing) of the text block by up to `±2%` (`±0.02em`). This is the preferred method because it imperceptibly compresses or expands the text to force a re-wrap without creating a ragged visual hole at the end of the previous line.
- **Engineering and fallback:** Use `text-wrap: balance` on headings and `text-wrap: pretty` on body. Where unsupported, test critical copy at every supported width and zoom setting; adjust the wording or apply a non-breaking space between the last two words only after checking that it does not cause overflow. `<wbr>` adds a wrap opportunity inside a long word; it does not prevent a final single-word line. Allow natural wrapping if a manual fix harms reflow. Use `orphans: 2; widows: 2;` for print page or column breaks.

### Exported graphics: pick the tier by displayed size
- A graphic exported at `2x` and shown at half its pixel width displays its text at half size. Assign the tier and its weight by the size the text is **shown**, not the size it is drawn on the canvas. Text drawn at 32px and shown at 16px uses the Text-1x weights (400, bolded 600).
- State the intended display width with the export, so the next editor can re-map tiers if the graphic is placed larger.

### Verify the variable font is really variable
- Some renderers (headless Chromium among them) snap variable-font weights to a few named steps when the font is installed by name, so 450 draws as 500 and 650 as 700. Text then reads heavier than the tokens intend.
- Load the font file directly with `@font-face` and `font-weight: 100 900`, then confirm that 450, 550, and 650 measure at different widths before exporting.

### What not to do
- Do not use `font-weight: 300` (Light) — too thin for job-site legibility.
- Do not use any typeface other than Work Sans for human text or JetBrains Mono for machine data.
- Do not invent UI tracking; Text-0.75x and Text-1x both use `0em`.
- Do not use display tiers in compact UI controls; use the functional Text-0.75x and Text-1x tiers or the explicitly documented component tier.

### Responsive Scaling (Desktop to Mobile)
- **The Rule:** Scale display text sizes down smoothly to ×0.75 at mobile breakpoints (e.g., a desktop 128px becomes 96px on mobile). However, **keep the original weights** (do not scale down the font-weight) to maintain the visual hierarchy and density.
- **Body Text Exception:** Body text does **not** scale on mobile. `Text-1x` holds at 16px (`Text-1s` = 16px) — see "Why Text-1x does not scale" above. UI text (`--text-1x`) also holds its size; the 40px touch target rule governs app surfaces, not display.
