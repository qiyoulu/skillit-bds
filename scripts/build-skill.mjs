#!/usr/bin/env node
// Build the Claude skill from this repository: node scripts/build-skill.mjs [outDir]
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// The built skill folder is committed at claude-skill/skillit-bds so a downloaded copy of the repository can be uploaded without building.
const folderRoot = resolve(process.argv[2] || join(repo, 'claude-skill'));
const outRoot = resolve(process.argv[2] || join(repo, 'dist'));
const version = readFileSync(join(repo, 'README.md'), 'utf8').match(/\*\*Version:\*\* (v[\d.]+)/)?.[1];
if (!version) throw new Error('README.md has no **Version:** line');
const skill = join(folderRoot, 'skillit-bds');

// What the skill carries. Human-only files, release history, the legacy icon archive and archived metrics stay out.
const INCLUDE = [
  'LLM-INSTRUCTIONS.md', 'README.md',
  'docs/ai-reference.md', 'docs/exceptions.json5', 'docs/conventions.md',
  'components', 'rules', 'voice', 'tokens',
  'brand/narrative.md', 'brand/strategy.md', 'brand/audience.md',
  'assets/icons', 'assets/logo',
  'scripts/lint.mjs', 'scripts/css-checks.mjs', 'scripts/legacy-icons.mjs',
];
const EXCLUDE = [/(^|\/)\.DS_Store$/, /^assets\/icons\/legacy(\/|$)/];

rmSync(skill, { recursive: true, force: true });
mkdirSync(skill, { recursive: true });
const copy = (path) => cpSync(join(repo, path), join(skill, path), {
  recursive: true,
  filter: (src) => !EXCLUDE.some((re) => re.test(relative(repo, src))),
});
for (const path of INCLUDE) {
  if (!existsSync(join(repo, path))) throw new Error(`missing ${path}`);
  copy(path);
}
writeFileSync(join(skill, 'SKILL.md'), readFileSync(join(repo, 'skill/SKILL.md'), 'utf8').replaceAll('{{VERSION}}', version));

let files = 0, bytes = 0;
const walk = (dir) => { for (const name of readdirSync(dir)) { const p = join(dir, name); const s = statSync(p); if (s.isDirectory()) walk(p); else { files++; bytes += s.size; } } };
walk(skill);

const zipPath = join(outRoot, `skillit-bds-${version}.zip`);
rmSync(zipPath, { force: true });
mkdirSync(outRoot, { recursive: true });
const zipped = spawnSync('zip', ['-qrX', zipPath, 'skillit-bds'], { cwd: folderRoot });
console.log(`Built ${relative(repo, skill) || skill}: ${files} files, ${(bytes / 1024).toFixed(0)} KB`);
console.log(zipped.status === 0 ? `Zipped: ${zipPath}` : 'zip not available; upload the folder or zip it yourself');
