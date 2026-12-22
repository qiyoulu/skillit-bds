import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, cpSync, readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scratch = join(process.env.HOME, '.hermes/cache/scratch');
mkdirSync(scratch, { recursive: true });
const fixture = mkdtempSync(join(scratch, 'bds-lint-test-'));
cpSync(join(repo, 'tokens'), join(fixture, 'tokens'), { recursive: true });
// Use the repaired generated block as the fixture's doc baseline; tests never
// depend on concurrent edits to the live documentation.
const baselineCss = readFileSync(join(fixture, 'tokens/generated/tokens.css'), 'utf8');
for (const name of ['color', 'typography']) writeFileSync(join(fixture, `tokens/docs/${name}.md`), `\`\`\`css\n${baselineCss}\n\`\`\`\n`);
const run = (args = [], env = {}) => {
  const result = spawnSync(process.execPath, [join(repo, 'scripts/lint.mjs'), '--repo', fixture, '--json', ...args], { encoding: 'utf8', cwd: scratch, env: { ...process.env, ...env } });
  const payload = result.stderr.split('@bds-lint-json-begin\n')[1]?.split('\n@bds-lint-json-end')[0];
  assert.ok(payload, result.stderr);
  return { ...JSON.parse(payload), status: result.status };
};
let serial = 0;
function external(text, ext = '.css') {
  const file = join(fixture, `fixture-${serial++}${ext}`);
  writeFileSync(file, text);
  return run([file]);
}
const has = (report, rule) => report.findings.some(f => f.rule === rule);

// CLI controls first: a clean rule and a white-on-white failure.
test('CLI is cwd independent, retains sentinels and clean status', () => {
  assert.equal(external('.a { color: var(--color-foreground); background: var(--color-surface); border-radius: var(--radius-sharp); }').status, 0);
});
test('ordinary declarations with inline white aliases fail at 1:1', () => {
  const r = external(':root { --fg: #FFFFFF; --bg: #FFFFFF; }\n.a { color: var(--fg); background-color: var(--bg); }');
  assert.ok(has(r, 'wcag_contrast'));
  assert.match(r.findings.find(f => f.rule === 'wcag_contrast').message, /1\.00:1/);
  assert.equal(r.status, 1);
});
test('canonical vars work without an inline root; background can come first', () => {
  assert.ok(has(external('.a { background: var(--color-surface); color: var(--color-surface); }'), 'wcag_contrast'));
});
test('normal text fails below 4.5 while large text passes at 3', () => {
  const root = ':root { --fg: #888888; --bg: #FFFFFF; }';
  assert.ok(has(external(root + '.a { color: var(--fg); background: var(--bg); font-size: 1rem; }'), 'wcag_contrast'));
  assert.equal(has(external(root + '.a { color: var(--fg); background: var(--bg); font-size: 1.5rem; }'), 'wcag_contrast'), false);
  assert.equal(has(external(root + '.a { color: var(--fg); background: var(--bg); font-size: 1.166667rem; font-weight: 700; }'), 'wcag_contrast'), false);
  assert.ok(has(external(root + '.a { color: var(--fg); background: var(--bg); font-size: 1.166667rem; font-weight: 650; }'), 'wcag_contrast'));
  assert.ok(has(external(':root { --fg: #BBBBBB; --bg: #FFFFFF; } .a { color: var(--fg); background: var(--bg); font-size: 2rem; }'), 'wcag_contrast'));
});
test('decimal declaration and reference names must be escaped', () => {
  assert.ok(has(external(':root { --space-1.5: 1rem; } .a { gap: var(--space-1.5); }'), 'css_identifier_invalid'));
  assert.equal(external('.a { gap: var(--space-1\\.5); }').status, 0);
});
test('unknown references are errors, known local aliases are allowed', () => {
  assert.ok(has(external('.a { gap: var(--space-does-not-exist); }'), 'token_reference_unknown'));
  assert.equal(external(':root { --local: var(--space-4); } .a { gap: var(--local); }').status, 0);
});
test('self and indirect cycles are errors even against a canonical token', () => {
  assert.ok(has(external(':root { --color-primary-hover: var(--color-primary-hover); }'), 'token_reference_cycle'));
  assert.ok(has(external(':root { --a: var(--b); --b: var(--a); }'), 'token_reference_cycle'));
});
test('safe binary radii and circle indicators pass; arbitrary radii fail', () => {
  for (const radius of ['0', '16px', '9999px', '50%', 'var(--radius-sharp)', 'var(--radius-soft)', 'var(--radius-pill)']) {
    assert.equal(external(`.status-dot { border-radius: ${radius}; }`).status, 0, radius);
  }
  for (const radius of ['12px', '2px', 'clamp(0px, 1vw, 16px)']) assert.ok(has(external(`.a { border-radius: ${radius} }`), 'radius_scale'), radius);
});
test('SVG rejects every hardcoded paint including palette and white', () => {
  for (const paint of ['#EF6F1A', '#FFFFFF', 'white', 'rgb(255,255,255)']) {
    assert.ok(has(external(`<svg><path fill='${paint}'/><path stroke="${paint}"/></svg>`, '.svg'), 'svg_fill_color'), paint);
  }
  assert.equal(external('<svg fill="currentColor"><path fill="none" stroke="currentColor"/></svg>', '.svg').status, 0);
});
test('warning status and severity overrides remain supported', () => {
  const path = join(fixture, 'warning.css');
  writeFileSync(path, '.a { text-transform: uppercase; }');
  assert.equal(run([path]).status, 2);
  assert.equal(run(['--severity', 'text_transform_uppercase=info', path]).status, 0);
});

test('repaired canonical fixture and validator pass from another cwd', () => {
  assert.equal(run().status, 0);
  const result = spawnSync(process.execPath, [join(repo, 'scripts/validate.mjs'), '--repo', fixture], { cwd: scratch, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /Skillit BDS validation passed/);
});
test('CSS fences check decimal references as well as declarations', () => {
  const r = external('```css\n:root { --space-1\\.5: 0.375rem; }\n.a { gap: var(--space-1.5); }\n```', '.md');
  assert.ok(r.findings.some(f => f.rule === 'css_identifier_invalid' && f.message.includes('var()')));
});
test('CSS and HTML examples share explicit component-local declarations', () => {
  const r = external('```css\n.a { width: calc(var(--active-step) * 1%); }\n```\n```html\n<div style="--active-step: 4;"></div>\n```', '.md');
  assert.equal(has(r, 'token_reference_unknown'), false);
  assert.ok(has(external('<div style="color: var(--color-surface); background: var(--color-surface);"></div>', '.html'), 'wcag_contrast'));
});

test('internal audit checks the icon inventory, not only external SVG fixtures', () => {
  const directory = join(fixture, 'assets/icons');
  mkdirSync(directory, { recursive: true });
  const icon = join(directory, 'control.svg');
  writeFileSync(icon, '<svg viewBox="0 0 24 24"><path fill="currentColor"/></svg>');
  assert.equal(run().status, 0);
  try {
    writeFileSync(icon, '<svg viewBox="0 0 24 24"><path fill="#232F36"/></svg>');
    assert.ok(run().findings.some(f => f.rule === 'svg_fill_color' && f.scope === 'assets/icons/control.svg'));
  } finally {
    writeFileSync(icon, '<svg viewBox="0 0 24 24"><path fill="currentColor"/></svg>');
  }
});

test('internal canonical checks catch hover, weight, scalar, doc cycle and Tailwind regressions', async t => {
  const css = join(fixture, 'tokens/generated/tokens.css');
  const original = readFileSync(css, 'utf8');
  // Isolate each mutation: canonical mismatch is required regardless of unrelated baseline findings.
  for (const [name, before, after, needle] of [
    ['hover black percentage', /(--color-background-hover:[^;]*black )10%/, '${1}20%', '--color-background-hover'],
    ['typography weight', /(--text-8x-weight:\s*)700/, '$1999', '--text-8x-weight'],
    ['spacing alias value', /(--space-1x:\s*)1rem/, '$12rem', '--space-1x'],
  ]) await t.test(name, () => {
    writeFileSync(css, original.replace(before, after));
    const r = run();
    assert.ok(r.findings.some(f => f.rule === 'token_css_drift' && f.message.includes(needle)));
    writeFileSync(css, original);
  });
  await t.test('document hover and typography drift', () => {
    for (const [doc, before, after, needle] of [
      ['color', /(--color-background-hover:[^;]*black )10%/, '${1}20%', '--color-background-hover'],
      ['typography', /(--text-8x-weight:\s*)700/, '${1}999', '--text-8x-weight'],
    ]) {
      const path = join(fixture, `tokens/docs/${doc}.md`), original = readFileSync(path, 'utf8');
      writeFileSync(path, original.replace(before, after));
      assert.ok(run().findings.some(f => f.rule === 'token_doc_drift' && f.message.includes(needle)));
      writeFileSync(path, original);
    }
  });
  await t.test('accessible variants may replace color tokens only under prefers-contrast', () => {
    const dir = join(fixture, 'rules'), path = join(dir, 'contrast-fixture.md');
    mkdirSync(dir, { recursive: true });
    const drift = css => {
      writeFileSync(path, '```css\n' + css + '\n```');
      return run().findings.some(f => f.rule === 'token_doc_drift' && f.scope?.includes('contrast-fixture'));
    };
    const swap = ':root { --color-link: var(--color-link-accessible); --color-link-hover: var(--color-link-accessible-hover); }';
    assert.equal(drift(`@media (prefers-contrast: more) { ${swap} }`), false);
    assert.equal(drift(swap), true);
    assert.equal(drift('@media (prefers-contrast: more) { :root { --color-link: var(--color-primary-accessible); } }'), true);
    writeFileSync(path, '');
  });
  await t.test('doc hover self-cycle', () => {
    writeFileSync(join(fixture, 'tokens/docs/color.md'), '```css\n:root { --color-primary-hover: var(--color-primary-hover); }\n```');
    const r = run();
    assert.ok(r.findings.some(f => f.rule === 'token_reference_cycle' && f.scope === 'tokens/docs/color.md'));
  });
  await t.test('undefined Tailwind references and JS escape decoding', () => {
    writeFileSync(join(fixture, 'tokens/generated/tailwind-theme.js'), "module.exports = { good: 'var(--space-1\\\\.5)', bad: 'var(--text-ui)' };\n");
    const r = run();
    assert.ok(r.findings.some(f => f.rule === 'token_reference_unknown' && f.message.includes('--text-ui')));
    assert.equal(r.findings.some(f => f.rule === 'css_identifier_invalid' && f.scope.endsWith('tailwind-theme.js')), false);
  });
});

test('copy mode flags banned terms with rule IDs, allowlists and sourced figures pass', () => {
  cpSync(join(repo, 'voice'), join(fixture, 'voice'), { recursive: true });
  cpSync(join(repo, 'README.md'), join(fixture, 'README.md'));
  const file = join(fixture, `copy-${serial++}.md`);
  writeFileSync(file, '# Hire Faster With Skillit\nWe leverage a seamless network. Read more [here](https://example.com).\nSelf-serve setup takes 5 minutes (Source: analytics, Nov 2026).\nOSHA training is included.\n');
  const report = run(['--copy', file]);
  const ids = report.findings.map(f => f.id);
  for (const id of ['BAN-AI-03', 'BAN-AI-11', 'VOICE-STYLE-03', 'HARD-05']) assert.ok(ids.includes(id), id);
  assert.ok(!report.findings.some(f => f.id === 'BAN-BRAND-01'), 'self-serve is allowed');
  assert.ok(!report.findings.some(f => f.rule === 'unsourced_metric'), 'sourced figure passes');
  assert.ok(!report.findings.some(f => f.rule === 'all_caps'), 'acronyms pass');
  assert.equal(report.bds_version, readFileSync(join(repo, 'README.md'), 'utf8').match(/\*\*Version:\*\* (v[\d.]+)/)[1]);
  assert.equal(report.status, 1);
});

test('banned lists in the guides must match voice/banned.json5', () => {
  cpSync(join(repo, 'voice'), join(fixture, 'voice'), { recursive: true });
  const llm = readFileSync(join(repo, 'LLM-INSTRUCTIONS.md'), 'utf8');
  writeFileSync(join(fixture, 'LLM-INSTRUCTIONS.md'), llm);
  assert.ok(!has(run(), 'banned_voice_sync'));
  writeFileSync(join(fixture, 'LLM-INSTRUCTIONS.md'), llm.replace('delve, tapestry', 'tapestry, synergy'));
  const drift = run().findings.find(f => f.rule === 'banned_voice_sync');
  assert.match(drift.message, /missing delve; extra synergy/);
});

test('design checks cite their hard-ban ID and section', () => {
  const report = external('.a { box-shadow: 0 1px 2px var(--color-foreground); text-align: center; border-radius: 8px; }');
  const cited = Object.fromEntries(report.findings.filter(f => f.id).map(f => [f.rule, `${f.id} ${f.source}`]));
  assert.equal(cited.box_shadow, 'HARD-02 LLM-INSTRUCTIONS.md §1.2');
  assert.equal(cited.text_align_center, 'HARD-03 LLM-INSTRUCTIONS.md §1.3');
  assert.equal(cited.radius_scale, 'HARD-04 LLM-INSTRUCTIONS.md §1.4');
});

test('box-shadow allows none and the overlay token, nothing else', () => {
  assert.ok(!has(external('.menu { box-shadow: var(--shadow-overlay); } .card { box-shadow: none; }'), 'box_shadow'));
  const raw = external('.card { box-shadow: 0 1px 2px var(--color-foreground); }');
  assert.ok(has(raw, 'box_shadow'));
  assert.match(raw.findings.find(f => f.rule === 'box_shadow').suggestion, /--shadow-overlay/);
});

const policyFixture = () => {
  for (const dir of ['voice', 'docs']) cpSync(join(repo, dir), join(fixture, dir), { recursive: true });
  cpSync(join(repo, 'README.md'), join(fixture, 'README.md'));
};
const draft = (text) => { const file = join(fixture, `draft-${serial++}.md`); writeFileSync(file, text); return file; };
const ids = (report) => report.findings.map(f => f.id);

test('ads channel enforces Google field limits as unwaivable errors', () => {
  policyFixture();
  const report = run(['--copy', '--channel', 'ads-search', draft('Headline 1: Find skilled construction workers fast\nHeadline 2: Hire craft pros\nPath 1: craft-professionals-hiring\n')]);
  const lengths = report.findings.filter(f => f.rule === 'channel_length');
  assert.deepEqual(lengths.map(f => [f.id, f.line, f.severity]), [['LIMIT-ADS-01', 1, 'error'], ['LIMIT-ADS-03', 3, 'error']]);
});

test('marketing email needs an opt-out and a postal address; quotes need consent', () => {
  policyFixture();
  const bare = run(['--copy', '--channel', 'email-marketing', draft('> “Skillit got me on a job site in a week, and the pay was right.” — Eric V.\n')]);
  for (const id of ['LAW-EMAIL-01', 'LAW-EMAIL-02', 'LAW-QUOTE-01']) assert.ok(ids(bare).includes(id), id);
  const done = run(['--copy', '--channel', 'email-marketing', draft('<!-- consent: Eric V., signed release, 2026-11-10 -->\n> “Skillit got me on a job site in a week, and the pay was right.” — Eric V.\n\nUnsubscribe · Skillit, 123 Main St, New York, NY 10001\n')]);
  assert.ok(!done.findings.some(f => /^LAW-/.test(f.id || '')), JSON.stringify(done.findings));
});

test('internal channel relaxes style only; brand words and figures still count', () => {
  policyFixture();
  const report = run(['--copy', '--channel', 'internal', draft('We can\'t ship until Friday! We leverage a 3x lift. Proud of it.\n')]);
  assert.ok(!report.findings.some(f => ['negative_contraction', 'exclamation'].includes(f.rule)));
  assert.ok(ids(report).includes('BAN-BRAND-03') && ids(report).includes('BAN-AI-03'));
  assert.equal(report.findings.find(f => f.rule === 'unsourced_metric').severity, 'warning');
  assert.throws(() => run(['--copy', '--channel', 'nope', draft('Hi.\n')]));
});

test('bds-allow needs a registered, matching, current exception and must skip something', () => {
  policyFixture();
  const register = join(fixture, 'docs/exceptions.json5');
  const original = readFileSync(register, 'utf8');
  writeFileSync(register, `{ exceptions: [
    { id: 'EXC-901', rule: 'HARD-04', applies_to: 'test', reason: 'test', approved_by: 'test', review_by: '2098-12-31' },
    { id: 'EXC-902', rule: 'HARD-03', applies_to: 'test', reason: 'test', approved_by: 'test', review_by: '2098-12-31' },
  ] }`);
  try {
    const css = '/* bds-allow HARD-04 EXC-901 -- test */\n.chat { border-radius: 24px; }\n.x { border-radius: 24px; } /* bds-allow HARD-04 EXC-099 */\n.y { border-radius: 24px; } /* bds-allow HARD-04 EXC-902 */\n/* bds-allow HARD-03 EXC-902 */\n.z { color: var(--color-foreground); }\n';
    const report = external(css);
    assert.deepEqual(report.findings.filter(f => f.rule === 'radius_scale').map(f => f.line).sort(), [3, 4]);
    const invalid = report.findings.filter(f => f.rule === 'exception_invalid').map(f => f.message);
    assert.ok(invalid.some(m => /EXC-099 is not in/.test(m)) && invalid.some(m => /EXC-902 covers HARD-03, not HARD-04/.test(m)));
    assert.ok(has(report, 'exception_unused'));
    const later = run([join(fixture, `fixture-${serial - 1}.css`)], { BDS_TODAY: '2099-01-01' });
    assert.ok(later.findings.some(f => f.rule === 'exception_expired'));
  } finally { writeFileSync(register, original); }
});

test('a growing field may use --radius-field; raw 24px still fails', () => {
  const report = external('.chat { border-radius: var(--radius-field); }\n.card { border-radius: 24px; }\n');
  assert.deepEqual(report.findings.filter(f => f.rule === 'radius_scale').map(f => f.line), [2]);
});

test('legal and platform limits cannot be waived', () => {
  policyFixture();
  const report = run(['--copy', '--channel', 'ads-search', draft('<!-- bds-allow LIMIT-ADS-01 EXC-006 -->\nHeadline 1: Find skilled construction workers fast\n')]);
  assert.ok(report.findings.some(f => f.rule === 'exception_invalid' && /cannot be waived/.test(f.message)));
  assert.ok(ids(report).includes('LIMIT-ADS-01'));
});

test('the exception register and channel file are validated', () => {
  policyFixture();
  assert.ok(!report_has_rule(run(), 'exception_register'));
  const path = join(fixture, 'docs/exceptions.json5');
  const original = readFileSync(path, 'utf8');
  writeFileSync(path, original.replace("id: 'EXC-007'", "id: 'EXC-006'").replace("rule: 'A11Y-CONTRAST'", "rule: 'HARD-99'").replace("id: 'EXC-008'", "id: 'EXC-002'"));
  const broken = run().findings.filter(f => f.rule === 'exception_register').map(f => f.message);
  assert.ok(broken.some(m => /duplicate/.test(m)) && broken.some(m => /unknown rule ID HARD-99/.test(m)) && broken.some(m => /EXC-002 is retired/.test(m)), broken.join('; '));
  writeFileSync(path, original);
  const chPath = join(fixture, 'voice/channels.json5');
  const ch = readFileSync(chPath, 'utf8');
  writeFileSync(chPath, ch.replace("severity: { negative_contraction: 'off', exclamation: 'off' }", "severity: { banned_voice: 'off' }"));
  assert.ok(run().findings.some(f => f.rule === 'channel_config' && /stay on internally/.test(f.message)));
  writeFileSync(chPath, ch);
});
function report_has_rule(report, rule) { return report.findings.some(f => f.rule === rule); }
