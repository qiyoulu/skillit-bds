# Skillit Kit BDS — unreleased
**Last updated:** 2026-12-17
**Status:** working version on `feature/channels-exceptions`. Channel tone and claim policy wait on Laura.

## Added
- **Channels** (`voice/channels.json5`, `scripts/lint.mjs --channel`): website, ads-search, linkedin, email-marketing, email-product, press, sales-deck and internal. Each inherits every base rule and adds its own: whether unsourced figures are errors, length limits, required content, and rules relaxed for it.
  - Google search ads: headlines up to 30 characters, descriptions up to 90, paths up to 15 (`LIMIT-ADS-01` to `03`).
  - LinkedIn: posts up to 3,000 characters (`LIMIT-LI-01`), and a note showing what readers see before "see more" (`LIMIT-LI-02`).
  - Marketing email: an opt-out link and a physical postal address, from CAN-SPAM (`LAW-EMAIL-01`, `02`).
  - Quotes in external copy need a consent note, from the FTC Endorsement Guides (`LAW-QUOTE-01`).
  - Internal copy relaxes contractions and exclamation marks only. A channel cannot turn off brand words or unsourced figures.
- **Exception register** (`docs/exceptions.json5`): the five contrast exceptions (Painter’s Tape on Canvas, Traffic Cone display text and focus on Canvas, Hard Hat icons, highlight tags), each with a rule ID, where it applies, the reason, the approver and a review date of 2027-06-30, under the new `A11Y-CONTRAST` rule ID. Lint contrast findings now cite `A11Y-CONTRAST`. Retired IDs are listed and cannot be reused.
- **`bds-allow` comments** (`scripts/lint.mjs`): skip one finding with a registered exception. Unknown, mismatched and expired exceptions fail; unused ones warn. Legal and platform limits cannot be waived.
- **Register checks** (`scripts/lint.mjs`): exception IDs are unique and point at real rules; channel files cannot turn off brand words or unsourced figures internally.

- **Claude skill** (`skill/SKILL.md`, `scripts/build-skill.mjs`): builds `dist/skillit-bds-<version>.zip` from the repository. The skill reads the core rules, loads only the files for the task, uses the real logo and icon files, runs the linter on its draft, and says what it could not check.
- **Built skill in the repository** (`claude-skill/skillit-bds/`): people who download the repository zip this folder and upload it, without building anything. A test fails if it is out of date. The README explains both install routes: the ZIP from design, or the downloaded repository.
- **Task router** (`LLM-INSTRUCTIONS.md`): a table at the top says which files to read and which check to run for copy, Hire UI, skillit.com, email, slides and print, charts, and icons or logos.

## Changed
- **`LLM-INSTRUCTIONS.md`** is a 16KB core instead of 40KB: the router, the hard bans, a token index, core rules, voice, a checklist and how to check work and report gaps. Repeated sentences are gone; the detail moved to `docs/ai-reference.md`. Voice is now §5 and the checklist §6.
- **`HUMAN-INSTRUCTIONS.md`** is rewritten for people: the rules in one minute, a contents list, a color table, shorter sentences, and the new email, consent and Claude notes. The rules are unchanged.
- **Legacy metrics** moved out of the files Claude reads, to `brand/archive/legacy-metrics.md`. Examples in `voice/brand-voice.md`, `brand/strategy.md` and `brand/audience.md` no longer depend on them: the data-poetry example uses a crew, not a Skillit statistic, and the others make the point without a figure. `voice/copy-examples.md` keeps its published copy with a note that its figures show structure only.
- **History removed from rule text:** lines such as "no colored toast-background exception remains" and "fresh exports include 15 additions", and stale counts ("106-icon", "116-asset").

## Fixed
- `LLM-INSTRUCTIONS.md` named v1.8 as the release; the version test now covers it.

## Changed rules
- **Fewer exceptions** (`LLM-INSTRUCTIONS.md` §1, `rules/layout.md`, `components/forms.md`, `HUMAN-INSTRUCTIONS.md`): five exceptions are now part of the rules, so nothing needs a waiver.
  - `HARD-02`: elevation has one level. Layers that float over the page (menus, dropdown lists, floating action bars) use `--shadow-overlay`.
  - `HARD-03`: centering is for a message that stands alone with nothing to align to, a lone empty state or a chat system line.
  - `HARD-04`: three radii by what the element is, and a field with a button inside has rounded ends: pill at one line (search), `--radius-field` if it grows (chat input).
- **New token:** `--radius-field` (24px), also `rounded-field` in the Tailwind theme. The linter accepts it; a raw 24px still fails.
- **Channel tone** (`voice/channels.json5`): each channel states its register, from the existing voice guide. LinkedIn adds at most three hashtags, at the end; press quotes are approved by the person quoted; sales slides carry each claim's source on the slide.

## Known limitations
- Quote detection is a heuristic: block quotes, and quoted sentences followed by a dash and a name.
- The postal-address check looks for a ZIP code or a PO box, not a specific address.
- Legal items are a baseline from the FTC and Google's help pages, not legal advice.
