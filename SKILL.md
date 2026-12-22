---
name: skillit-bds
description: Skillit's brand design system (v1.16). Use for anything made for Skillit or Skillit Hire, including copy, emails, ads, LinkedIn posts, slides, documents, print, charts, icons, logo use, skillit.com pages and Hire UI, and for checking a draft against Skillit's brand rules.
---

# Skillit brand design system (v1.16)

1. **Read `LLM-INSTRUCTIONS.md` first.** It holds the hard bans, the voice rules and a table that says which other files to read for the task. Load only those files.
2. **Ask what you are making if it is unclear,** and for copy, which channel: website, ads-search, linkedin, email-marketing, email-product, press, sales-deck or internal.
3. **Use the real files** for logos and icons, from `assets/logo/` and `assets/icons/`. Never redraw, retype or recolor them.
4. **Check your work before you hand it over.** This skill's linter needs only Node:
   - Copy: save the draft as a file and name its channel, for example `node scripts/lint.mjs --copy post.md --channel linkedin`. The channels are website, ads-search, linkedin, email-marketing, email-product, press, sales-deck and internal.
   - CSS, HTML or SVG: name the file, for example `node scripts/lint.mjs onboarding.css`.

   Run it from this skill's folder. Fix what it finds and run it again. Tell the person what is left, with each rule ID. If code cannot run here, go through the checklist in `LLM-INSTRUCTIONS.md` §6 and say the draft was not linted.
5. **Say what you could not check:** figures, customer names and quotes you cannot verify, and decisions no rule covers ("no rule"). For a gap, follow well-supported convention, name the source, and suggest an entry for `docs/conventions.md`.
6. **Exceptions** are only the ones in `docs/exceptions.json5`. Never invent one, and never waive a legal or platform limit.

This skill is the skillit-bds repository itself: GitHub's **Download ZIP** gives the skill, and `.gitattributes` keeps out what Claude does not need. Changes go in the repository, never in an uploaded copy.
