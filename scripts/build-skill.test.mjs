import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { skillFiles } from './build-skill.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('the Download ZIP stays within the 200-file upload limit', () => {
  const files = skillFiles();
  assert.ok(files.length <= 200, `${files.length} files; mark more export-ignore in .gitattributes`);
  for (const path of ['SKILL.md', 'LLM-INSTRUCTIONS.md', 'scripts/lint.mjs', 'assets/icons/check.svg']) assert.ok(files.includes(path), `${path} must be in the ZIP`);
  for (const path of files) assert.ok(!/^(releases|assets\/icons\/legacy|brand\/archive)\//.test(path) && !/^assets\/logo\/.*\.png$/.test(path), `${path} should stay out`);
});

test('SKILL.md names the README version', () => {
  const version = readFileSync(join(repo, 'README.md'), 'utf8').match(/\*\*Version:\*\* (v[\d.]+)/)[1];
  const skillMd = readFileSync(join(repo, 'SKILL.md'), 'utf8');
  assert.match(skillMd, /^---\nname: skillit-bds\ndescription: /);
  assert.ok(skillMd.includes(`(${version})`), `SKILL.md should say ${version}`);
});

test('the built skill carries its instructions, assets and a working linter', () => {
  const out = mkdtempSync(join(tmpdir(), 'bds-skill-'));
  const build = spawnSync(process.execPath, [join(repo, 'scripts/build-skill.mjs'), out], { encoding: 'utf8' });
  assert.equal(build.status, 0, build.stderr);
  const skill = join(out, 'skillit-bds');
  for (const path of ['SKILL.md', 'LLM-INSTRUCTIONS.md', 'docs/ai-reference.md', 'voice/channels.json5', 'docs/exceptions.json5', 'assets/logo/lockup-canvas.svg', 'assets/icons/check.svg']) assert.ok(existsSync(join(skill, path)), path);
  const draft = join(out, 'draft.md');
  writeFileSync(draft, 'Headline 1: Find skilled construction workers fast\n');
  const lint = spawnSync(process.execPath, [join(skill, 'scripts/lint.mjs'), '--copy', draft, '--channel', 'ads-search'], { encoding: 'utf8', cwd: skill });
  assert.equal(lint.status, 1);
  assert.match(lint.stdout, /LIMIT-ADS-01/);
  writeFileSync(join(out, 'draft2.md'), 'We built a seamless platform!\n');
  const lint2 = spawnSync(process.execPath, [join(skill, 'scripts/lint.mjs'), '--copy', 'draft2.md'], { encoding: 'utf8', cwd: out });
  assert.doesNotMatch(lint2.stdout, /path_missing/);
  assert.match(lint2.stdout, /BAN-AI-11/);
});
