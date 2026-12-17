import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('the built skill carries its instructions, assets and a working linter', () => {
  const out = mkdtempSync(join(tmpdir(), 'bds-skill-'));
  const build = spawnSync(process.execPath, [join(repo, 'scripts/build-skill.mjs'), out], { encoding: 'utf8' });
  assert.equal(build.status, 0, build.stderr);
  const skill = join(out, 'skillit-bds');
  const version = readFileSync(join(repo, 'README.md'), 'utf8').match(/\*\*Version:\*\* (v[\d.]+)/)[1];
  const skillMd = readFileSync(join(skill, 'SKILL.md'), 'utf8');
  assert.match(skillMd, /^---\nname: skillit-bds\ndescription: /);
  assert.ok(skillMd.includes(version) && !skillMd.includes('{{VERSION}}'));
  for (const path of ['LLM-INSTRUCTIONS.md', 'docs/ai-reference.md', 'voice/channels.json5', 'docs/exceptions.json5', 'assets/logo/lockup-canvas.svg', 'assets/icons/check.svg']) assert.ok(existsSync(join(skill, path)), path);
  for (const path of ['HUMAN-INSTRUCTIONS.md', 'releases', 'assets/icons/legacy', 'brand/archive']) assert.ok(!existsSync(join(skill, path)), `${path} should stay out`);
  const draft = join(out, 'draft.md');
  writeFileSync(draft, 'Headline 1: Find skilled construction workers fast\n');
  const lint = spawnSync(process.execPath, [join(skill, 'scripts/lint.mjs'), '--copy', draft, '--channel', 'ads-search'], { encoding: 'utf8', cwd: skill });
  assert.equal(lint.status, 1);
  assert.match(lint.stdout, /LIMIT-ADS-01/);
});

test('the committed claude-skill folder matches a fresh build', () => {
  const out = mkdtempSync(join(tmpdir(), 'bds-skill-fresh-'));
  const build = spawnSync(process.execPath, [join(repo, 'scripts/build-skill.mjs'), out], { encoding: 'utf8' });
  assert.equal(build.status, 0, build.stderr);
  const list = (root) => {
    const files = new Map();
    const walk = (dir) => { for (const name of readdirSync(dir)) { const p = join(dir, name); if (statSync(p).isDirectory()) walk(p); else files.set(relative(root, p), readFileSync(p)); } };
    walk(root);
    return files;
  };
  const fresh = list(join(out, 'skillit-bds'));
  const committed = list(join(repo, 'claude-skill/skillit-bds'));
  const stale = [...fresh].filter(([path, bytes]) => !committed.get(path)?.equals(bytes)).map(([path]) => path);
  const extra = [...committed.keys()].filter((path) => !fresh.has(path));
  assert.deepEqual({ stale, extra }, { stale: [], extra: [] }, 'run node scripts/build-skill.mjs and commit claude-skill/');
});

test('the built linter finds a draft by a path relative to where it runs', () => {
  const out = mkdtempSync(join(tmpdir(), 'bds-skill-cwd-'));
  assert.equal(spawnSync(process.execPath, [join(repo, 'scripts/build-skill.mjs'), out]).status, 0);
  writeFileSync(join(out, 'draft.md'), 'We built a seamless platform!\n');
  const lint = spawnSync(process.execPath, [join(out, 'skillit-bds/scripts/lint.mjs'), '--copy', 'draft.md'], { encoding: 'utf8', cwd: out });
  assert.doesNotMatch(lint.stdout, /path_missing/);
  assert.match(lint.stdout, /BAN-AI-11/);
});
