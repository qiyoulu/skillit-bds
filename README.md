# Skillit brand guide
**Version:** v1.14 · **Last updated:** 2026-12-17 · [Release notes](./releases/v1.14.md)

Use these files when you write, present, design, or build something for Skillit.

- [Everyone else: download the guide and assets](#for-everyone-else).
- [Engineering: setup, integration, and verification](#for-the-engineering-team).

## For everyone else

### Get the files

1. On the GitHub repository page, choose **Code → Download ZIP**. Repository access is required.
2. Unzip the download.
3. Open `HUMAN-INSTRUCTIONS.md` for the plain-language brand guide.
4. Use the supplied files in `assets/logo/` and `assets/icons/`. Choose current files, not the legacy folder; ask design if you are unsure which asset to use.

### Use Claude

The **skillit-bds skill** teaches Claude these rules. Claude reads what it needs for the task, checks its draft with the linter, and tells you what it could not check.

**Install it**

1. Download `skillit-bds-v1.14.zip` from the [v1.14 release on GitHub](https://github.com/skillit-eng/skillit-bds/releases/tag/v1.14). Keep it zipped.
2. In Claude, open **Plugins** in the sidebar ([claude.ai/plugins](https://claude.ai/plugins)).
3. Select **Add**, then **Upload plugin**, and choose the ZIP.
4. Check that **skillit-bds** appears under **Your plugins**.

If Skillit's organization has already shared the skill, skip the download: open **Plugins**, go to **Your plugins** › **Show all**, and turn **skillit-bds** on. Shared plugins start off.

If you do not see **Upload plugin**, uploads are turned off for your account. Ask an organization owner to turn on **Plugins and skills** under **Organization settings** › **Library** › **Policy**.

**Use it**

Type `/` in a chat and pick **skillit-bds**, or just ask; Claude uses the skill when the task is for Skillit. Say what you are making and where it is going, for example "a LinkedIn post about our Dallas hiring event". Review the result before sharing it. Claude cannot approve a claim or replace a brand review.

**Update it**

When a new version is released, open the skill's **⋯** menu on the Plugins page, choose **Remove**, then upload the new ZIP.

## For the engineering team

### Get a local copy

Git and repository access are required. Clone the engineering mirror:

```bash
git clone https://github.com/skillit-eng/skillit-bds.git
cd skillit-bds
```

This is a specification and asset repository, not an application. There is no application installation or build step.

### Pull updates

Run only inside your BDS clone. Commit or stash local edits first, and confirm the remote points to the BDS repository you intend to track.

```bash
git remote -v
git status
git switch main
git pull --ff-only origin main
```

### Integration points

- Canonical design values: `tokens/tokens.json5`.
- Rules for layout, accessibility, photography, data visualization and iconography: [`rules/`](./rules/layout.md).
- CSS and Tailwind exports: [`tokens/generated/tokens.css`](./tokens/generated/tokens.css) and [`tokens/generated/tailwind-theme.js`](./tokens/generated/tailwind-theme.js).
- Component specifications: [`components/`](./components/README.md) (start with the index).
- Approved artwork: `assets/icons/` and `assets/logo/`.

Consumer applications own their stylesheets, components, and copied assets. Review and adopt changes in those repositories. Do not copy application-specific CSS into the BDS or merge BDS history into an application repository. Updating this repository does not deploy an application.

### Icons and migration

The [icon guide](./components/icons.md#naming-and-migration) covers **106 canonical icons** and the previous-to-current ID map. Matching Heroicons names does not automatically redirect a Heroicons helper to Skillit artwork.

The [legacy archive](./assets/icons/legacy/README.md) contains **75 frozen icons**. Consumers must explicitly select its folder or copied resolver; old root paths are not automatically restored. Do not normalize or redraw archived files.

After fresh icon exports, preview eligible paint replacements before applying them:

```bash
ruby scripts/normalize_icon_colors.rb --dry-run
ruby scripts/normalize_icon_colors.rb
```

Use `--backup-dir /path/to/backup` to retain changed originals. The normalizer preserves geometry and contrasting multicolor layers. Complex paints are skipped for review. `--check` exits 1 when conversion is needed and 2 for invalid input.

For AI-assisted implementation, read [LLM-INSTRUCTIONS.md](./LLM-INSTRUCTIONS.md) and the relevant references. Exact values come from `tokens/tokens.json5`. Project guidance does not override an agent’s system instructions.

### Check a copy draft

Generation and checking are separate steps. After drafting, run:

```bash
node scripts/lint.mjs --copy path/to/draft.md
```

It checks banned words, transitions and hype from `voice/banned.json5`, banned sentence structures, negative contractions, exclamation marks, "here" links, title case and all caps, and figures with no source on the same line. Each finding names its rule ID and the guide section it comes from; `--json` adds the BDS version and the time of the check. Exit 0 is clean, 1 has errors, 2 has warnings. It cannot judge plain language or overselling: a person still reviews the draft.

### Check a draft for a channel

Add `--channel` to run that channel's checks on top of the base rules:

```bash
node scripts/lint.mjs --copy ad.md --channel ads-search
```

Channels live in `voice/channels.json5`: website, ads-search, linkedin, email-marketing, email-product, press, sales-deck and internal. Each sets whether unsourced figures are errors, field and post length limits, required content such as the unsubscribe link and postal address in marketing email, and rules relaxed for that channel. Internal copy relaxes contractions and exclamation marks only; brand words and unsourced figures still count. Quotes in external copy need a `<!-- consent: who, how, date -->` note. Legal and platform limits (`LAW-*`, `LIMIT-*`) are errors and cannot be waived.

### Exceptions

Approved exceptions live in `docs/exceptions.json5`, each with a rule ID, where it applies, the reason, who approved it and a review date. To skip one finding, put a comment on the same line or the line above:

```css
/* bds-allow HARD-04 EXC-002 -- chat input grows */
```

The linter fails on an exception that is not registered, covers a different rule or is past its review date, and warns on one that skips nothing. To add an exception, get it approved and add it to the register first.

### Build and release the Claude skill

After tagging a release, build the skill from the repository root:

```bash
node scripts/build-skill.mjs
```

This writes `dist/skillit-bds/` and `dist/skillit-bds-v1.14.zip`. The skill carries `skill/SKILL.md`, `LLM-INSTRUCTIONS.md`, `docs/ai-reference.md`, the components, rules, tokens, voice and brand files, current icons and logos, and the linter. It leaves out the human guide, release notes, the legacy icon archive and archived metrics. Edit the repository, never the built copy.

Attach the ZIP to the GitHub release so people can download it:

```bash
gh release create v1.14 dist/skillit-bds-v1.14.zip --repo skillit-eng/skillit-bds --title "v1.14" --notes-file releases/v1.14.md
```

If the release already exists, add the ZIP to it instead:

```bash
gh release upload v1.14 dist/skillit-bds-v1.14.zip --repo skillit-eng/skillit-bds
```

To give everyone the skill, an organization owner uploads the ZIP on the Plugins page and shares it from the skill's **⋯** menu.

### Verification

Run from the repository root:

```bash
node scripts/validate.mjs
node --test scripts/*.test.mjs
uv run --with playwright --with json5 python scripts/test-browser.py
uv run --with tinycss2 --with playwright python scripts/test-components.py
uv run --with json5 --with pillow python scripts/test-instructions.py
uv run --with playwright --with pillow python scripts/export-logo-pngs.py --check
ruby scripts/test_normalize_icon_colors.rb
ruby scripts/normalize_icon_colors.rb --check
```

Node checks have no package dependencies. Ruby requires REXML. Python dependencies are supplied through `uv`; browser tests require Chromium, with `BDS_BROWSER_BIN` available to specify its path.

Tests cover design-value consistency, documentation, components, assets, and the legacy archive. Logo export parity depends on the installed browser build. Passing tests does not establish accessibility conformance for a deployed page; see the [requirements and known limitations](./rules/accessibility.md).
