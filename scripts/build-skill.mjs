#!/usr/bin/env node
// Build the Claude skill ZIP: node scripts/build-skill.mjs [outDir]
// The skill is the repository itself. GitHub's Download ZIP already is the skill, because
// .gitattributes marks everything Claude does not need as export-ignore. This script makes the
// same ZIP from your working copy (committed and new files), for sending before a change is merged.
import { readFileSync, rmSync, mkdirSync, cpSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outRoot = resolve(process.argv[2] || join(repo, 'dist'));
const LIMIT = 200; // Claude's upload limit for a skill ZIP

const version = readFileSync(join(repo, 'README.md'), 'utf8').match(/\*\*Version:\*\* (v[\d.]+)/)?.[1];
if (!version) throw new Error('README.md has no **Version:** line');
if (!readFileSync(join(repo, 'SKILL.md'), 'utf8').includes(`(${version})`)) throw new Error(`SKILL.md does not say ${version}; update it with README.md`);

const git = (args, input) => {
  const r = spawnSync('git', args, { cwd: repo, encoding: 'utf8', input });
  if (r.status !== 0) throw new Error(r.stderr);
  return r.stdout;
};

// The files the ZIP carries: tracked and new files that .gitattributes does not export-ignore.
export const skillFiles = () => {
  const all = git(['ls-files', '--cached', '--others', '--exclude-standard']).split('\n').filter(Boolean);
  return git(['check-attr', '--stdin', 'export-ignore'], all.join('\n'))
    .split('\n').filter((l) => l && !l.endsWith(': set')).map((l) => l.split(': ')[0])
    .filter((p) => existsSync(join(repo, p)));
};

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = skillFiles();
  if (files.length > LIMIT) throw new Error(`${files.length} files: the skill upload allows at most ${LIMIT}. Mark more files export-ignore in .gitattributes.`);
  const skill = join(outRoot, 'skillit-bds');
  rmSync(skill, { recursive: true, force: true });
  mkdirSync(skill, { recursive: true });
  for (const p of files) cpSync(join(repo, p), join(skill, p));
  const zipPath = join(outRoot, `skillit-bds-${version}.zip`);
  rmSync(zipPath, { force: true });
  const zipped = spawnSync('zip', ['-qrXD', zipPath, 'skillit-bds'], { cwd: outRoot });
  console.log(`Built ${files.length} files`);
  console.log(zipped.status === 0 ? `Zipped: ${zipPath}` : `zip not available; upload ${skill} zipped yourself`);
}
