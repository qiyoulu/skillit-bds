# Skillit brand guide
**Version:** v1.16 · **Last updated:** 2026-12-22 · [Release notes](./releases/v1.16.md)

Use these files when you write, present, design, or build something for Skillit.

- [Everyone else: download the guide and assets](#for-everyone-else).
- [Engineering: setup, integration, and verification](#for-the-engineering-team).

## For everyone else

### Get the files

1. On GitHub, choose **Code → Download ZIP**. You need access to the repository.
2. Unzip it and open `HUMAN-INSTRUCTIONS.md`, the plain-language guide.
3. Use the logos and icons in `assets/logo/` and `assets/icons/`. PNG logo exports and retired icons are not in the ZIP; find them in `assets/logo/` and `assets/icons/legacy/` on GitHub. Ask design if you are unsure which file to use.

### Use Claude

Claude has these rules only if the **skillit-bds** skill is in your account. To check, ask Claude "Which skillit-bds version are you using?" If it answers v1.16, you are ready. If it names an older version or none, install the skill:

1. On GitHub, choose **Code → Download ZIP**. Do not unzip it.
2. In Claude, open **Plugins** ([claude.ai/plugins](https://claude.ai/plugins)). If an older **skillit-bds** is under **Your plugins**, open it and choose **Remove** from the **⋯** menu.
3. Select **Add**, then **Upload plugin**, and choose the ZIP. If there is no **Upload plugin**, ask an organization owner to turn on uploads.
4. Check that **skillit-bds** appears under **Your plugins**, then type `/` and pick it.

Your upload reaches only your account, and new versions do not install themselves. Repeat these steps after each release. An organization owner can instead add the ZIP for everyone in Claude's organization settings; if they do, remove your own copy so Claude does not have two versions to choose from.

Then say what you are making and where it is going, for example "a LinkedIn post about our Dallas hiring event". Review the result before you share it; Claude cannot approve a claim or replace a brand review.

## For the engineering team

### Get a local copy

Git and repository access are required. Clone the engineering mirror:

```bash
git clone https://github.com/skillit-eng/skillit-bds.git
cd skillit-bds
```

This is a specification and asset repository, not an application; there is nothing to install or build.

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

### The Claude skill

The repository is the skill. `SKILL.md` sits at the top, and `.gitattributes` decides what GitHub's **Download ZIP** carries, so the ZIP always matches `main`. Pushing does not update copies already in Claude; each one is replaced by uploading the new ZIP. When you add a file Claude does not need, mark it `export-ignore` in `.gitattributes`. `scripts/build-skill.test.mjs` fails if the ZIP would pass Claude's 200-file upload limit or if `SKILL.md` and this README name different versions.

To send a change before it is merged, run `node scripts/build-skill.mjs`. It writes `dist/skillit-bds-v1.16.zip` from your working copy. Say the version when you send it.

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
