import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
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
