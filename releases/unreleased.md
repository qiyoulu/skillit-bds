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
- **Exception register** (`docs/exceptions.json5`): 10 exceptions already written into the guides, each with a rule ID, where it applies, the reason, the approver and a review date of 2027-06-30. New contrast rule ID `A11Y-CONTRAST` for the contrast exceptions.
- **`bds-allow` comments** (`scripts/lint.mjs`): skip one finding with a registered exception. Unknown, mismatched and expired exceptions fail; unused ones warn. Legal and platform limits cannot be waived.
- **Register checks** (`scripts/lint.mjs`): exception IDs are unique and point at real rules; channel files cannot turn off brand words or unsourced figures internally.

## Open questions for Laura
- What else relaxes for internal copy?
- Tone and claim policy per channel: every `TBD (Laura)` in `voice/channels.json5`. For example, may ads use any figure?
- Who approves copy exceptions, and should they expire by default?
- Will she review in GitHub? If so, a CODEOWNERS file can require her approval on `voice/` and the exception register.

## Known limitations
- Quote detection is a heuristic: block quotes, and quoted sentences followed by a dash and a name.
- The postal-address check looks for a ZIP code or a PO box, not a specific address.
- Legal items are a baseline from the FTC and Google's help pages, not legal advice.
