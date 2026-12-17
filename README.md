# Skillit brand guide
**Version:** v1.15 · **Last updated:** 2026-12-17 · [Release notes](./releases/v1.15.md)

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

You need a ZIP of the skill to upload. How you get one depends on what you have.

*If design sent you `skillit-bds-v1.15.zip`:* keep it zipped and go to step 4.

*If you downloaded this repository from GitHub (Code › Download ZIP):*

1. Unzip the download.
2. Open the unzipped folder, then the `claude-skill` folder inside it.
3. Zip the `skillit-bds` folder on its own:
   - Mac: right-click `skillit-bds` and choose **Compress "skillit-bds"**.
   - Windows: right-click `skillit-bds` and choose **Compress to ZIP file** (or **Send to › Compressed (zipped) folder**).

   Do not upload the whole repository ZIP. Claude needs the ZIP that has `skillit-bds` at the top, with `SKILL.md` inside it.

Then, either way:

4. In Claude, open **Plugins** in the sidebar ([claude.ai/plugins](https://claude.ai/plugins)).
5. Select **Add**, then **Upload plugin**, and choose the ZIP.
6. Check that **skillit-bds** appears under **Your plugins**.

If you do not see **Upload plugin**, uploads are turned off for your account. Ask an organization owner to turn them on.

**Use it**

Type `/` in a chat and pick **skillit-bds**, or just ask; Claude uses the skill when the task is for Skillit. Say what you are making and where it is going, for example "a LinkedIn post about our Dallas hiring event". Review the result before sharing it. Claude cannot approve a claim or replace a brand review.

To check which version you have, ask Claude "Which skillit-bds version are you using?" This copy of the repository is v1.15.

**Update it**

New versions do not install themselves. When one comes out, open **skillit-bds** on the Plugins page, choose **Remove** from its **⋯** menu, then upload the new ZIP the same way.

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

The [icon guide](./components/icons.md#naming-and-migration) covers **129 canonical icons** and the previous-to-current ID map. Matching Heroicons names does not automatically redirect a Heroicons helper to Skillit artwork.

The [legacy archive](./assets/icons/legacy/README.md) contains **75 frozen icons**. Consumers must explicitly select its folder or copied resolver; old root paths are not automatically restored. Do not normalize or redraw archived files.

After fresh icon exports, preview eligible paint replacements before applying them:

```bash
ruby scripts/normalize_icon_colors.rb --dry-run
ruby scripts/normalize_icon_colors.rb
```

Use `--backup-dir ../icon-backup` to keep the changed originals in a folder next to the repository. The normalizer preserves geometry and contrasting multicolor layers. Complex paints are skipped for review. `--check` exits 1 when conversion is needed and 2 for invalid input.

For AI-assisted implementation, read [LLM-INSTRUCTIONS.md](./LLM-INSTRUCTIONS.md) and the relevant references. Exact values come from `tokens/tokens.json5`. Project guidance does not override an agent’s system instructions.

### Check a copy draft

Generation and checking are separate steps. After drafting, run:

```bash
node scripts/lint.mjs --copy post.md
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
/* bds-allow A11Y-CONTRAST EXC-010 -- one highlight tag per card */
```

The linter fails on an exception that is not registered, covers a different rule or is past its review date, and warns on one that skips nothing. To add an exception, get it approved and add it to the register first.

### Build the Claude skill

Run before committing any change to the rules, and commit the result:

```bash
node scripts/build-skill.mjs
```

This updates `claude-skill/skillit-bds/`, the folder people zip after downloading the repository, and writes `dist/skillit-bds-v1.15.zip` to send to people. A test fails if `claude-skill/` is out of date. The skill carries `skill/SKILL.md`, `LLM-INSTRUCTIONS.md`, `docs/ai-reference.md`, the components, rules, tokens, voice and brand files, current icons and logos, and the linter. It leaves out the human guide, release notes, the legacy icon archive and archived metrics. Edit the source files, never the built copy.

When you send the ZIP, say the version in the message, so people know to replace an older one.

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
