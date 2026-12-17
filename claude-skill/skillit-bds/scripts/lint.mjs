#!/usr/bin/env node
/**
 * Skillit BDS lint: zero-dependency canonical and artifact consistency checks.
 * node scripts/lint.mjs                    internal token/CSS/doc parity
 * node scripts/lint.mjs <path> ...         external CSS/HTML/JS/SVG/MD checks
 * --repo <path>                           override script-relative repository
 * --severity rule=error|warning|info       repeatable rule override
 * --copy <path> ...                      copy checks on prose drafts (.md/.txt), rule IDs from voice/banned.json5
 * --channel linkedin                      with --copy: add that channel's checks from voice/channels.json5
 * --json                                  stderr JSON between stable sentinels
 * Exit: 0 clean, 1 errors, 2 warnings (info does not fail).
 * validate.mjs runs this same current consistency contract.
 * Regression tests: node --test scripts/*.test.mjs
 * Static contrast checks explicit same-rule pairs, opaque hex/named black/white
 * and resolved aliases. Browser checks are required for cascade, alpha, color-mix,
 * gradients and inherited text styles; unresolved pairs are reported as info.
 */

import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { resolve, relative, extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkLegacyIcons } from './legacy-icons.mjs';
import { parseCss, cssFences, htmlStyles, customValues, decodeIdentifier, checkReferences, compareCanonical, checkGeometry, checkContrast, checkSvgPaint, jsStrings } from './css-checks.mjs';

// =================================================================
// CLI parsing
// =================================================================
const argv = process.argv.slice(2);
let wantsJson = false;
let copyMode = false;
let channelName = null;
const severityOverrides = new Map();
const pathArgs = [];
let repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--json') wantsJson = true;
  else if (a === '--copy') copyMode = true;
  else if (a === '--channel' || a.startsWith('--channel=')) {
    channelName = a === '--channel' ? argv[++i] : a.slice(10);
    if (!channelName) throw new Error('--channel requires a name');
  }
  else if (a === '--repo' || a.startsWith('--repo=')) {
    const value = a === '--repo' ? argv[++i] : a.slice(7);
    if (!value) throw new Error('--repo requires a path');
    repo = resolve(value);
  } else if (a === '--severity' || a.startsWith('--severity=')) {
    const value = a === '--severity' ? argv[++i] : a.slice(11);
    const [rule, sev] = (value || '').split('=');
    if (!rule || !['error', 'warning', 'info'].includes(sev)) throw new Error('expected --severity rule=error|warning|info');
    severityOverrides.set(rule, sev);
  } else if (a.startsWith('--')) throw new Error(`unknown option ${a}`);
  else pathArgs.push(a);
}
const internalMode = pathArgs.length === 0;

// =================================================================
// Banned terms (voice/banned.json5 is canonical)
// =================================================================
function loadBannedTerms() {
  const path = resolve(repo, 'voice/banned.json5');
  if (!existsSync(path)) return [];
  return parseJson5(readFileSync(path, 'utf8')).terms.map((t) => ({
    ...t,
    re: new RegExp(`\\b(?:${t.pattern || escapeRe(t.term).replace(/ /g, '\\s+')})\\b`, 'gi'),
    allowRes: (t.allow || []).map((a) => new RegExp(escapeRe(a), 'gi')),
  }));
}
function bdsVersion() {
  const path = resolve(repo, 'README.md');
  if (!existsSync(path)) return null;
  return readFileSync(path, 'utf8').match(/\*\*Version:\*\* (v[\d.]+)/)?.[1] ?? null;
}
function loadJson5(relPath, key) {
  const path = resolve(repo, relPath);
  return existsSync(path) ? parseJson5(readFileSync(path, 'utf8'))[key] : null;
}
const today = process.env.BDS_TODAY || new Date().toISOString().slice(0, 10);
const RULE_ID = /^(?:HARD-\d\d|BAN-[A-Z]+-\d\d|VOICE-[A-Z]+-\d\d|A11Y-[A-Z]+|LAW-[A-Z]+-\d\d|LIMIT-[A-Z]+-\d\d)$/;
const UNWAIVABLE = /^(?:LAW|LIMIT)-/;
// Exception comments: <!-- bds-allow RULE EXC-NNN -- reason --> or /* bds-allow RULE EXC-NNN -- reason */
const ALLOW_RE = /(?:<!--|\/\*)\s*bds-allow\s+(\S+)\s+(\S+)(?:\s+--\s*(.*?))?\s*(?:-->|\*\/)/g;
const CONSENT_RE = /<!--\s*consent:[^>]*-->/gi;
const allows = [];
function collectAllows(text, scope) {
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(ALLOW_RE)) allows.push({ scope, line: i + 1, rule: m[1], exc: m[2], reason: m[3] || '', used: false });
  });
}
function maskComments(text) {
  return text.replace(ALLOW_RE, (m) => m.replace(/[^\n]/g, ' ')).replace(CONSENT_RE, (m) => m.replace(/[^\n]/g, ' '));
}
const sectionSource = { brand: 'LLM-INSTRUCTIONS.md §5, voice/brand-voice.md', ai_ism: 'LLM-INSTRUCTIONS.md §5', transition: 'LLM-INSTRUCTIONS.md §5', hype: 'LLM-INSTRUCTIONS.md §5' };
function checkBannedTerms(text, scope) {
  const lines = text.split('\n');
  for (const term of loadBannedTerms()) {
    lines.forEach((line, i) => {
      let masked = line;
      for (const a of term.allowRes) masked = masked.replace(a, (m) => ' '.repeat(m.length));
      for (const m of masked.matchAll(term.re)) {
        report({ rule: 'banned_voice', id: term.id, source: sectionSource[term.category], severity: term.severity, scope, line: i + 1, message: `banned ${term.category.replace('_', '-')} "${m[0]}"`, suggestion: `use: ${term.use}` });
      }
    });
  }
}

// Approved fresh exports retain their semantic or contrasting layer paints.
// Applies only to these exact repository paths, never to similarly named external SVGs.
const approvedIconPaints = new Map(Object.entries({
  'checkbox-checked.svg': ['#ef6f1a', '#232f36'],
  'checkbox-unchecked.svg': ['#ef6f1a'],
  'check-circle.svg': ['#33663d', '#ffffff'],
  'x-octagon.svg': ['#c8102e', '#ffffff'],
  'information-square.svg': ['#007ca6', '#ffffff'],
  'information-circle.svg': ['#007ca6', '#ffffff'],
  'puzzle-piece.svg': ['#33663d'],
  'pause-circle.svg': ['#232f36', '#ffffff'],
  'play-circle.svg': ['#232f36', '#ffffff'],
  'radio-checked.svg': ['#ef6f1a', '#232f36'],
  'radio-unchecked.svg': ['#f7f1ed'],
  'switch-off.svg': ['#ffffff', '#232f36'],
  'switch-on.svg': ['#ffffff', '#33663d'],
  'exclamation-triangle.svg': ['#feb11c', '#232f36'],
  'checkbox-bar.svg': ['#ef6f1a', '#232f36'],
}).map(([name, paints]) => [resolve(repo, 'assets/icons', name), new Set(paints)]));
const approvedPaintsFor = path => approvedIconPaints.get(resolve(path)) || new Set();

// =================================================================
// json5 — zero-dep recursive-descent parser
// =================================================================
function parseJson5(text) {
  let i = 0; const N = text.length;
  function ws() {
    while (i < N) {
      const c = text[i];
      if (c === ' ' || c === '\n' || c === '\t' || c === '\r') { i++; continue; }
      if (c === '/' && text[i + 1] === '/') {
        while (i < N && text[i] !== '\n') i++;
        continue;
      }
      if (c === '/' && text[i + 1] === '*') {
        i += 2;
        while (i < N && !(text[i] === '*' && text[i + 1] === '/')) i++;
        i += 2;
        continue;
      }
      break;
    }
  }
  function expect(s) {
    ws();
    if (text.slice(i, i + s.length) !== s) throw new Error(`expected "${s}" at offset ${i}`);
    i += s.length;
  }
  function parseValue() {
    ws();
    const c = text[i];
    if (c === '{') return parseObject();
    if (c === '[') return parseArray();
    if (c === '"' || c === "'") return parseString(c);
    if (c === 't') { expect('true'); return true; }
    if (c === 'f') { expect('false'); return false; }
    if (c === 'n') { expect('null'); return null; }
    if (c === '-' || c === '+' || c === '.' || (c >= '0' && c <= '9')) return parseNumber();
    throw new Error(`unexpected "${c}" at offset ${i}`);
  }
  function parseString(q) {
    if (text[i] !== q) throw new Error(`expected quote at offset ${i}`);
    i++;
    let out = '';
    while (i < N) {
      const c = text[i];
      if (c === q) { i++; return out; }
      if (c === '\\') {
        const e = text[i + 1];
        const map = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', '"': '"', "'": "'", '\\': '\\' };
        if (map[e]) { out += map[e]; i += 2; continue; }
        if (e === 'u') { out += String.fromCharCode(parseInt(text.slice(i + 2, i + 6), 16)); i += 6; continue; }
        throw new Error(`unknown escape \\${e}`);
      }
      out += c; i++;
    }
    throw new Error('unterminated string');
  }
  function parseNumber() {
    const s = i;
    if (text[i] === '-' || text[i] === '+') i++;
    while (i < N && /[0-9.eE+-]/.test(text[i])) i++;
    const v = Number(text.slice(s, i));
    if (Number.isNaN(v)) throw new Error(`not a number: "${text.slice(s, i)}"`);
    return v;
  }
  function parseArray() {
    expect('[');
    const a = [];
    ws();
    if (text[i] === ']') { i++; return a; }
    while (true) {
      a.push(parseValue());
      ws();
      if (text[i] === ',') { i++; ws(); if (text[i] === ']') { i++; return a; } continue; }
      if (text[i] === ']') { i++; return a; }
      throw new Error('expected , or ]');
    }
  }
  function parseObject() {
    expect('{');
    const o = {};
    ws();
    if (text[i] === '}') { i++; return o; }
    while (true) {
      ws();
      let key;
      const c = text[i];
      if (c === '"' || c === "'") key = parseString(c);
      else {
        const s = i;
        while (i < N && /[A-Za-z0-9_$]/.test(text[i])) i++;
        key = text.slice(s, i);
      }
      ws();
      expect(':');
      o[key] = parseValue();
      ws();
      if (text[i] === ',') { i++; ws(); if (text[i] === '}') { i++; return o; } continue; }
      if (text[i] === '}') { i++; return o; }
      throw new Error('expected , or }');
    }
  }
  return parseValue();
}

// =================================================================
// Load canonical tokens
// =================================================================
const tokensPath = resolve(repo, 'tokens/tokens.json5');
const tokensRaw = readFileSync(tokensPath, 'utf8');
const tokens = parseJson5(tokensRaw);

function normalizeHex(h) {
  const m = /^#([0-9a-fA-F]{3,8})$/.exec(h);
  return m ? '#' + m[1].toUpperCase() : h;
}
function isHex(s) { return /^#[0-9a-fA-F]{3,8}$/.test(s); }
function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function cssEscapeKey(k) { return k.replace(/\./g, '\\.'); }

function cssVarFor(path) {
  const segs = path.split('.');
  if (segs[0] !== 'base') return null;
  if (segs[1] === 'color') {
    const ren = { bg: 'background', fg: 'foreground', primary: 'primary', success: 'success', error: 'error', warning: 'warning', link: 'link', surface: 'surface' };
    if (segs[2] === 'hover') {
      if (ren[segs[3]]) return `--color-${ren[segs[3]]}-hover`;
      return null;
    }
    if (ren[segs[2]]) return `--color-${ren[segs[2]]}`;
    return null;
  }
  if (segs[1] === 'spacing') return `--space-${cssEscapeKey(segs.slice(2).join('.').replace(/^space-/, ''))}`;
  if (segs[1] === 'typography') {
    if (segs[2] === 'text') return `--text-${cssEscapeKey(segs.slice(3).join('.'))}`;
    if (segs[2] === 'family') return `--font-${segs[3]}`;
    if (segs[2] === 'padding') return `--padding-${cssEscapeKey(segs.slice(3).join('.'))}`;
    if (segs[2] === 'weight') return `--weight-${segs[3]}`;
  }
  if (segs[1] === 'radius') return `--radius-${segs[2]}`;
  if (segs[1] === 'shadow') return `--shadow-${segs[2]}`;
  if (segs[1] === 'layout') return `--${segs.slice(2).join('-')}`;
  if (segs[1] === 'breakpoint') return `--breakpoint-${segs[2]}`;
  if (segs[1] === 'motion') {
    if (segs[2] === 'duration') return `--duration-${segs[3]}`;
    if (segs[2] === 'easing') return `--${segs[3] === 'out' ? 'ease-out' : segs[3] === 'in' ? 'ease-in' : segs[3]}`;
  }
  if (segs[1] === 'z') return `--z-${segs[2]}`;
  return null;
}

function flatten(node, prefix, acc) {
  if (acc === undefined) acc = {};
  if (node && typeof node === 'object' && '$value' in node) {
    const path = prefix.slice(0, -1);
    acc[path] = {
      value: node.$value,
      type: node.$type || '',
      description: node.$description || '',
      role: node.$extensions?.['org.skillit.role'] || '',
      extensions: node.$extensions || {},
      _path: path,
      _cssVar: cssVarFor(path),
    };
    return acc;
  }
  for (const [k, v] of Object.entries(node || {})) {
    if (k.startsWith('$')) continue;
    flatten(v, prefix + k + '.', acc);
  }
  return acc;
}

// tokens.json5 has its leaves under `base`; pass an empty prefix and the
// first-level `base` key contributes `base` naturally.
const TOKEN = flatten(tokens, '', {});

// Expand every canonical scalar plus the independently authored typography fields.
// Dotted source keys are preserved by cssVarFor(), then decoded for Map lookup.
const CANONICAL = new Map();
const addCanonical = (name, value, required = true) => CANONICAL.set(decodeIdentifier(name), { value: String(value), required });
for (const t of Object.values(TOKEN)) {
  if (!t._cssVar) continue;
  if (t.type === 'typography') {
    const fields = { fontSize: '', fontWeight: '-weight', lineHeight: '-leading', letterSpacing: '-tracking' };
    for (const [field, suffix] of Object.entries(fields)) {
      if (t.value[field] != null) addCanonical(t._cssVar + suffix, t.value[field]);
    }
    if (t.extensions['org.skillit.sm']) addCanonical(t._cssVar + '-sm', t.extensions['org.skillit.sm']);
    if (t.extensions['org.skillit.print']) addCanonical(t._cssVar + '-print', t.extensions['org.skillit.print'], false);
  } else addCanonical(t._cssVar, t.value);
}
const GENERATED_CSS_PATH = resolve(repo, 'tokens/generated/tokens.css');
const GENERATED_VALUES = existsSync(GENERATED_CSS_PATH) ? customValues(parseCss(readFileSync(GENERATED_CSS_PATH, 'utf8'))) : new Map();
const KNOWN_VALUES = new Map([...GENERATED_VALUES, ...[...CANONICAL].map(([name, t]) => [name, t.value])]);

// Sanity check: how many color leaves did we see?
const colorCount = Object.values(TOKEN).filter((t) => t.type === 'color').length;
if (!existsSync(tokensPath)) throw new Error('tokens/tokens.json5 missing');
if (colorCount === 0) throw new Error('tokens/tokens.json5 loaded but no color leaves found — schema changed?');

const BRAND_HEX = Object.values(TOKEN)
  .filter((t) => t.type === 'color' && typeof t.value === 'string' && isHex(t.value))
  .map((t) => normalizeHex(t.value));

// =================================================================
// WCAG 2.x relative luminance + contrast (sanity-checked against
// #767676/#FFFFFF=4.54 and #000/#FFF=21 at boot)
// =================================================================
function relLuminance(hex) {
  let s = hex.replace('#', '');
  if (s.length === 3) s = s.split('').map((c) => c + c).join('');
  if (s.length === 8) s = s.slice(0, 6);
  const toLin = (c) => {
    const v = parseInt(c, 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLin(s.slice(0, 2)) + 0.7152 * toLin(s.slice(2, 4)) + 0.0722 * toLin(s.slice(4, 6));
}
function contrastRatio(a, b) {
  const L1 = relLuminance(a), L2 = relLuminance(b);
  const [hi, lo] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (hi + 0.05) / (lo + 0.05);
}
if (Math.abs(contrastRatio('#000000', '#FFFFFF') - 21) > 0.1) {
  throw new Error('contrast sanity check failed (black/white)');
}
if (Math.abs(contrastRatio('#767676', '#FFFFFF') - 4.54) > 0.05) {
  throw new Error('contrast sanity check failed (#767676/#FFFFFF)');
}

// =================================================================
// Findings buffer + reporter
// =================================================================
const findings = [];
// Hard bans in LLM-INSTRUCTIONS.md §1 that a check enforces. Bans 6, 8, 9 and 10 need a person.
const HARD_BAN_IDS = {
  hard_token_reference: 'HARD-01', svg_fill_color: 'HARD-01',
  box_shadow: 'HARD-02',
  text_align_center: 'HARD-03',
  radius_scale: 'HARD-04',
  text_transform_uppercase: 'HARD-05', all_caps: 'HARD-05', title_case: 'HARD-05',
  gradient_banned: 'HARD-07',
  token_reference_unknown: 'HARD-11',
};
function report(f) {
  if (!f.id && (f.rule === 'wcag_contrast' || f.rule === 'wcag_contrast_unresolved')) f = { ...f, id: 'A11Y-CONTRAST', source: 'rules/accessibility.md, docs/exceptions.json5' };
  if (!f.id && HARD_BAN_IDS[f.rule]) {
    const id = HARD_BAN_IDS[f.rule];
    f = { ...f, id, source: `LLM-INSTRUCTIONS.md §1.${Number(id.slice(5))}` };
  }
  if (severityOverrides.has(f.rule)) {
    f = { ...f, severity: severityOverrides.get(f.rule) };
  }
  findings.push(f);
}

// =================================================================
// Line-indexed scan + :root finder
// =================================================================
function scan(text, re) {
  const out = [];
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(re);
    if (m) out.push({ line: i + 1, col: (m.index ?? 0) + 1, lineText: lines[i], match: m[0] });
  }
  return out;
}
/** Like scan() but returns the captured group value separately so callers don't
 *  index m[1] on h.match (m[0]).  Used by rules that need just the RHS of a CSS
 *  property.  Automatically adds the g flag if missing; callers do not need to
 *  pass /g themselves. */
function scanCapture(text, re) {
  if (!re.flags.includes('g')) re = new RegExp(re.source, re.flags + 'g');
  const out = [];
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    for (const lm of lines[i].matchAll(re)) {
      out.push({ line: i + 1, col: lm.index + 1, lineText: lines[i], match: lm[0], value: (lm[1] || '').trim() });
    }
  }
  return out;
}
/** Scan every line for a regex that captures the hex marker; return every
 *  occurrence as a `match` with line/char position, even where the match
 *  spans just a hex fragment inside a larger string literal. */
function scanHexes(text) {
  const re = /#[0-9a-fA-F]{3,8}/g;
  const out = [];
  let m;
  while ((m = re.exec(text)) != null) {
    const line = text.slice(0, m.index).split('\n').length;
    out.push({ line, col: m.index - text.lastIndexOf('\n', m.index) + 1, text: text.slice(m.index, m.index + m[0].length) });
  }
  return out;
}
function findRootRanges(text) {
  const ranges = [];
  const re = /:root\s*\{/g;
  let m;
  while ((m = re.exec(text)) != null) {
    const startOffset = m.index;
    let depth = 0;
    let i = re.lastIndex - 1;
    while (i < text.length) {
      const c = text[i];
      if (c === '{') depth++;
      if (c === '}') { depth--; if (depth === 0) break; }
      i++;
    }
    ranges.push([text.slice(0, startOffset).split('\n').length, text.slice(0, i).split('\n').length]);
  }
  return ranges;
}
function rel(p) { return relative(repo, p); }
function stripCodeFences(text) { const blank = (m) => m.replace(/[^\n]/g, ' '); return text.replace(/```[\s\S]*?```/g, blank).replace(/`[^`\n]*`/g, blank); }

// =================================================================
// INTERNAL RULES
// =================================================================
function lintInternal() {
  const cssPath = resolve(repo, 'tokens/generated/tokens.css');
  const colorMdPath = resolve(repo, 'tokens/docs/color.md');
  const layoutMdPath = resolve(repo, 'rules/layout.md');
  const typoPath = resolve(repo, 'tokens/docs/typography.md');
  const voicePath = resolve(repo, 'voice/brand-voice.md');
  const llmMdPath = resolve(repo, 'LLM-INSTRUCTIONS.md');

  const canonicalValues = new Map([...CANONICAL].map(([name, t]) => [name, t.value]));
  if (!existsSync(cssPath)) {
    report({ rule: 'token_css_drift', severity: 'error', scope: rel(cssPath), message: 'generated tokens.css is missing' });
  } else {
    const css = readFileSync(cssPath, 'utf8'), blocks = parseCss(css);
    checkReferences(css, blocks, canonicalValues, rel(cssPath), report);
    compareCanonical(blocks, CANONICAL, rel(cssPath), 'token_css_drift', report, { required: true });
  }
  const generatedPath = resolve(repo, 'tokens/generated');
  if (existsSync(generatedPath)) for (const name of readdirSync(generatedPath)) {
    if (!/\.(?:js|mjs|cjs)$/.test(name)) continue;
    const path = join(generatedPath, name), text = readFileSync(path, 'utf8');
    for (const literal of jsStrings(text)) {
      checkReferences(literal.text, [], GENERATED_VALUES, rel(path), report, literal.line - 1);
    }
  }
  const iconDirectory = resolve(repo, 'assets/icons');
  if (existsSync(iconDirectory)) {
    for (const path of expandPath(iconDirectory).filter(path => path.endsWith('.svg'))) {
      if (!frozenLegacyPaths.has(resolve(path))) checkSvgPaint(readFileSync(path, 'utf8'), rel(path), report, approvedPaintsFor(path));
    }
  }

  // Every fenced CSS example gets syntax/reference/cycle checks, not just color.md.
  // Declared canonical values must agree, but a doc need not repeat the entire scale.
  for (const directory of ['tokens/docs', 'rules', 'components', 'docs']) {
    const full = resolve(repo, directory);
    if (!existsSync(full)) continue;
    for (const path of expandPath(full).filter(path => path.endsWith('.md'))) {
      const md = readFileSync(path, 'utf8');
      const segments = [...cssFences(md), ...htmlStyles(md)];
      const docValues = new Map([...KNOWN_VALUES, ...customValues(segments.flatMap(f => parseCss(f.text)))]);
      for (const fence of segments) {
        const blocks = parseCss(fence.text);
        checkReferences(fence.text, blocks, docValues, rel(path), report, fence.line - 1);
        compareCanonical(blocks, CANONICAL, rel(path), 'token_doc_drift', report, { lineOffset: fence.line - 1 });
      }
    }
  }
  // Color and typography copy-paste blocks are contract surfaces: missing values
  // are drift too. Other docs intentionally publish subsets of the token scale.
  for (const [path, prefixes] of [[colorMdPath, ['--color-']], [typoPath, ['--font-', '--text-', '--padding-', '--weight-']]]) {
    if (!existsSync(path)) {
      report({ rule: 'token_doc_block_missing', severity: 'error', scope: rel(path), message: 'canonical token documentation is missing' });
      continue;
    }
    const fences = cssFences(readFileSync(path, 'utf8'));
    const roots = fences.flatMap(f => parseCss(f.text)).filter(b => /:root\b/.test(b.selector));
    const declared = customValues(roots);
    for (const [name, t] of CANONICAL) {
      if (t.required !== false && prefixes.some(prefix => name.startsWith(prefix)) && !declared.has(name)) {
        report({ rule: 'token_doc_drift', severity: 'error', scope: rel(path), message: `copy-paste block missing ${name}`, suggestion: 'add the canonical declaration to the token block' });
      }
    }
  }

  // layout_max_width_drift
  const maxWidth = TOKEN['base.layout.max-width-content']?.value;
  if (maxWidth && existsSync(layoutMdPath)) {
    const layout = readFileSync(layoutMdPath, 'utf8');
    if (layout.includes('1168px') && maxWidth !== '1168px') {
      report({ rule: 'layout_max_width_drift', severity: 'error', scope: 'rules/layout.md', message: `rules/layout.md still references historical "1168px" but tokens.json5 says --max-width-content = ${maxWidth}`, suggestion: `replace "1168px" with "${maxWidth}"` });
    }
  }

  // typography_escape_drift
  if (existsSync(typoPath)) {
    const text = readFileSync(typoPath, 'utf8');
    if (/--text-1\\\\\.5x|--space-1\\\\\.5|--text-0\\\\\.75x/.test(text)) {
      report({ rule: 'typography_escape_drift', severity: 'error', scope: 'tokens/docs/typography.md', message: 'double-escaped dotted token (e.g. --text-1\\\\.5x) — single-escape required', suggestion: 'use \\. (single backslash before escaped period) to match tokens.css' });
    }
  }

  // exception register and channel file
  const hardIds = new Set(existsSync(llmMdPath) ? readFileSync(llmMdPath, 'utf8').match(/`HARD-\d\d`/g)?.map((s) => s.slice(1, -1)) : []);
  const banIds = new Set(loadBannedTerms().map((term) => term.id));
  const knownRule = (id) => RULE_ID.test(id) && (id.startsWith('HARD-') ? hardIds.has(id) : id.startsWith('BAN-') ? banIds.has(id) : true);
  const exceptionList = loadJson5('docs/exceptions.json5', 'exceptions') || [];
  const retiredExc = new Set(loadJson5('docs/exceptions.json5', 'retired') || []);
  const seenExc = new Set();
  for (const e of exceptionList) {
    const scope = `docs/exceptions.json5 › ${e.id || '?'}`;
    for (const key of ['id', 'rule', 'applies_to', 'reason', 'approved_by', 'review_by']) if (!e[key]) report({ rule: 'exception_register', severity: 'error', scope, message: `missing ${key}` });
    if (e.id && !/^EXC-\d{3}$/.test(e.id)) report({ rule: 'exception_register', severity: 'error', scope, message: 'ID must look like EXC-001' });
    if (seenExc.has(e.id)) report({ rule: 'exception_register', severity: 'error', scope, message: 'duplicate ID; never reuse one' });
    if (retiredExc.has(e.id)) report({ rule: 'exception_register', severity: 'error', scope, message: `${e.id} is retired; use a new ID` });
    seenExc.add(e.id);
    if (e.rule && !knownRule(e.rule)) report({ rule: 'exception_register', severity: 'error', scope, message: `unknown rule ID ${e.rule}` });
    if (e.rule && UNWAIVABLE.test(e.rule)) report({ rule: 'exception_register', severity: 'error', scope, message: `${e.rule} cannot be waived` });
    if (e.review_by && !/^\d{4}-\d{2}-\d{2}$/.test(e.review_by)) report({ rule: 'exception_register', severity: 'error', scope, message: 'review_by must be YYYY-MM-DD' });
    else if (e.review_by && e.review_by < today) report({ rule: 'exception_expired', severity: 'warning', scope, message: `review was due ${e.review_by}`, suggestion: 'renew, change or retire it' });
  }
  const channels = loadJson5('voice/channels.json5', 'channels') || {};
  for (const [name, ch] of Object.entries(channels)) {
    const scope = `voice/channels.json5 › ${name}`;
    if (!['external', 'internal'].includes(ch.scope)) report({ rule: 'channel_config', severity: 'error', scope, message: 'scope must be external or internal' });
    for (const [rule, sev] of Object.entries(ch.severity || {})) if (!['off', 'info', 'warning', 'error'].includes(sev)) report({ rule: 'channel_config', severity: 'error', scope, message: `bad severity ${sev} for ${rule}` });
    if (ch.scope === 'internal' && ch.severity && ['banned_voice', 'unsourced_metric'].some((r) => ch.severity[r] === 'off')) report({ rule: 'channel_config', severity: 'error', scope, message: 'brand words and unsourced figures stay on internally; internal decks get forwarded' });
  }

  // banned_voice_sync: every list in the guides matches voice/banned.json5
  const terms = loadBannedTerms();
  const dupes = terms.map((t) => t.id).filter((id, i, all) => all.indexOf(id) !== i);
  if (dupes.length) report({ rule: 'banned_id_duplicate', severity: 'error', scope: 'voice/banned.json5', message: `rule IDs must be unique: ${[...new Set(dupes)].join(', ')}`, suggestion: 'give each term its own ID and never reuse a retired one' });
  if (terms.length && existsSync(voicePath) && existsSync(llmMdPath)) {
    const listed = (text, label) => {
      const m = text.match(new RegExp(`\\*\\*Banned ${escapeRe(label)}:\\*\\*\\s*([^\\n]+)`));
      return m ? m[1].replace(/[“”"*.]/g, '').split(/,\s*/).map((w) => w.trim().toLowerCase()).filter(Boolean) : null;
    };
    const llm = readFileSync(llmMdPath, 'utf8');
    const voice = readFileSync(voicePath, 'utf8');
    const lists = [
      ['LLM-INSTRUCTIONS.md', 'words (brand voice)', 'brand', llm],
      ['voice/brand-voice.md', 'words', 'brand', voice],
      ['LLM-INSTRUCTIONS.md', 'words (AI-isms)', 'ai_ism', llm],
      ['LLM-INSTRUCTIONS.md', 'transitions', 'transition', llm],
      ['LLM-INSTRUCTIONS.md', 'hype', 'hype', llm],
    ];
    for (const [file, label, category, text] of lists) {
      const doc = listed(text, label);
      const canon = terms.filter((t) => t.category === category).map((t) => t.term.toLowerCase());
      if (!doc) { report({ rule: 'banned_voice_sync', severity: 'error', scope: file, message: `no "Banned ${label}:" list found` }); continue; }
      const missing = canon.filter((w) => !doc.includes(w));
      const extra = doc.filter((w) => !canon.includes(w));
      if (missing.length || extra.length) report({ rule: 'banned_voice_sync', severity: 'error', scope: file, message: `banned ${label} differ from voice/banned.json5` + (missing.length ? `; missing ${missing.join(', ')}` : '') + (extra.length ? `; extra ${extra.join(', ')}` : ''), suggestion: 'edit voice/banned.json5 first, then copy the list into the guide' });
    }
  }
}

// =================================================================
// EXTERNAL RULES
// =================================================================
function lintExternalFile(pathStr) {
  const text = readFileSync(pathStr, 'utf8');
  collectAllows(text, rel(pathStr));
  const ext = extname(pathStr).toLowerCase();

  if (/\.(png|jpe?g|gif|webp|zip|pdf|woff2?|eot|ttf)$/i.test(pathStr)) return;
  const isCss = ext === '.css' || ext === '.scss';
  const isHtmlish = ext === '.html' || ext === '.htm' || ext === '.svg' || ext === '.md';
  const isJsOrCss = isCss || ['.js', '.mjs', '.ts', '.jsx', '.tsx'].includes(ext);

  // hard_token_reference
  if (isCss) {
    const rootRanges = findRootRanges(text);
    for (const h of scan(text, /#[0-9a-fA-F]{3,8}\b/g)) {
      if (rootRanges.some(([a, b]) => h.line >= a && h.line <= b)) continue;
      const onBrand = BRAND_HEX.includes(normalizeHex(h.match));
      if (!onBrand) {
        report({ rule: 'hard_token_reference', severity: 'error', scope: rel(pathStr), line: h.line, message: `non-token hex ${h.match} on line ${h.line}`, suggestion: 'move the value into :root and reference via var(--…)' });
      } else {
        report({ rule: 'hard_token_reference', severity: 'warning', scope: rel(pathStr), line: h.line, message: `brand hex ${h.match} hardcoded on line ${h.line}`, suggestion: 'use var(--…) — keeps theme switching working' });
      }
    }
  }

  if (isCss) {
    const blocks = parseCss(text);
    checkReferences(text, blocks, KNOWN_VALUES, rel(pathStr), report);
    checkGeometry(blocks, KNOWN_VALUES, rel(pathStr), report);
    checkContrast(blocks, KNOWN_VALUES, rel(pathStr), report);
  } else if (isHtmlish) {
    const segments = [...(ext === '.md' ? cssFences(text) : []), ...htmlStyles(text)];
    const locals = new Map([...KNOWN_VALUES, ...customValues(segments.flatMap(f => parseCss(f.text)))]);
    for (const fence of segments) {
      const blocks = parseCss(fence.text);
      checkReferences(fence.text, blocks, locals, rel(pathStr), report, fence.line - 1);
      checkGeometry(blocks, locals, rel(pathStr), report, fence.line - 1);
      checkContrast(blocks, locals, rel(pathStr), report, fence.line - 1);
    }
  } else if (isJsOrCss) {
    for (const literal of jsStrings(text)) checkReferences(literal.text, [], KNOWN_VALUES, rel(pathStr), report, literal.line - 1);
  }

  // box_shadow
  if (isCss) {
    for (const h of scanCapture(text, /box-shadow\s*:\s*([^;}]+)/g)) {
      const value = h.value.replace(/!important/i, '').trim();
      if (/^(?:none|var\(--shadow-overlay\)|inherit|initial|unset|revert)$/i.test(value)) continue;
      report({ rule: 'box_shadow', severity: 'error', scope: rel(pathStr), line: h.line, message: `box-shadow ${value} on line ${h.line}`, suggestion: 'no shadows; a floating menu, dropdown list or floating action bar uses var(--shadow-overlay)' });
    }
  }

  // text_transform_uppercase
  if (isCss) {
    for (const h of scan(text, /text-transform\s*:\s*uppercase\b/g)) {
      report({ rule: 'text_transform_uppercase', severity: 'warning', scope: rel(pathStr), line: h.line, message: `text-transform: uppercase on line ${h.line}`, suggestion: 'type acronyms/proper-nouns directly' });
    }
  }

  // px_font_size
  if (isCss) {
    for (const h of scan(text, /font-size\s*:\s*[^;]*?\b\d+(\.\d+)?px\b/g)) {
      report({ rule: 'px_font_size', severity: 'error', scope: rel(pathStr), line: h.line, message: `font-size in px on line ${h.line}`, suggestion: 'use rem or var(--text-*)' });
    }
  }

  // text_align_center
  if (isCss) {
    for (const h of scan(text, /text-align\s*:\s*center\b/g)) {
      report({ rule: 'text_align_center', severity: 'error', scope: rel(pathStr), line: h.line, message: `text-align: center on line ${h.line}`, suggestion: 'use text-align: left' });
    }
  }

  // gradient_banned
  if (isCss) {
    for (const h of scan(text, /(linear-gradient|radial-gradient|conic-gradient)\s*\(/g)) {
      report({ rule: 'gradient_banned', severity: 'error', scope: rel(pathStr), line: h.line, message: `gradient() on line ${h.line}`, suggestion: 'use two adjacent surfaces with a hard edge' });
    }
  }

  // opacity_filter_hover
  if (isCss) {
    for (const h of scan(text, /filter\s*:[^;]*brightness\(/g)) {
      report({ rule: 'opacity_filter_hover', severity: 'warning', scope: rel(pathStr), line: h.line, message: `filter: …brightness() on line ${h.line}`, suggestion: 'use the matching --color-*-hover token' });
    }
  }

  // chart_sequential_scale
  if (isJsOrCss) {
    // walk the file for any `[` and pull the inner list until the matching `]`.
    // This survives quoted arrays like ['#111','#222','#333'] that the
    // lookbehind/lookahead form silently skipped.
    const re = /\[/g;
    let m;
    while ((m = re.exec(text)) != null) {
      const openAt = m.index;
      let closeAt = -1, depth = 0, i = openAt;
      const lines = text.split('\n');
      while (i < text.length) {
        const c = text[i];
        if (c === '[') depth++;
        else if (c === ']') { depth--; if (depth === 0) { closeAt = i; break; } }
        i++;
      }
      if (closeAt < 0) continue;
      const inner = text.slice(openAt + 1, closeAt);
      const hexes = (inner.match(/#[0-9a-fA-F]{3,8}/g) || []).map(normalizeHex);
      if (hexes.length < 3) continue;
      if (hexes.every((h) => sameHueFamily(h, hexes[0]))) {
        const lineOf = text.slice(0, openAt).split('\n').length;
        report({ rule: 'chart_sequential_scale', severity: 'warning', scope: rel(pathStr), line: lineOf, message: `sequential hex array with ${hexes.length} ${hueName(hexes[0])} steps`, suggestion: 'use one base hex + stepped opacity (100% / N%)' });
      }
    }
  }

  // SVG paint must inherit: on-palette literals still break theming.
  if (ext === '.svg' && !frozenLegacyPaths.has(resolve(pathStr))) checkSvgPaint(text, rel(pathStr), report, approvedPaintsFor(pathStr));
  else if (isHtmlish) {
    for (const m of text.matchAll(/<svg\b[\s\S]*?<\/svg>/gi)) {
      const offset = text.slice(0, m.index).split('\n').length - 1;
      checkSvgPaint(m[0], rel(pathStr), f => report({ ...f, line: f.line + offset }));
    }
  }

  // smart_quotes (in copy; code blocks excluded)
  if (isHtmlish) {
    const body = stripCodeFences(text);
    for (const h of scan(body, /\b(Dont|cant|wont|isnt|youre|theyre)\b/g)) {
      report({ rule: 'smart_quotes', severity: 'info', scope: rel(pathStr), line: h.line, message: `straight apostrophe in "${h.match}"`, suggestion: "use curly apostrophe (\u2019) per brand voice" });
    }
  }

  // banned_voice (in markdown body)
  if (ext === '.md') checkBannedTerms(stripCodeFences(text), rel(pathStr));
}

// =================================================================
// COPY RULES (--copy): prose drafts, generation kept separate from this audit
// =================================================================
const ACRONYMS = new Set(['OSHA', 'HVAC', 'AI', 'MEP', 'USA', 'US', 'CEO', 'FAQ', 'PDF', 'CSV', 'SMS', 'URL', 'BLS', 'NCCER', 'ASAP', 'PPE', 'CDL', 'LLC', 'README', 'CODEOWNERS', 'REXML', 'WCAG']);
function lintCopyFile(pathStr) {
  const scope = rel(pathStr);
  // Like Vale, skip code and URLs: only the words a reader sees are checked.
  const raw = readFileSync(pathStr, 'utf8');
  collectAllows(stripCodeFences(raw), scope);
  const text = maskComments(stripCodeFences(raw)).replace(/\]\([^)]*\)/g, ']()').replace(/https?:\/\/\S+/g, (m) => ' '.repeat(m.length));
  checkBannedTerms(text, scope);
  const lines = text.split('\n');
  const rule = (name, id, source, severity, re, message, suggestion) => lines.forEach((line, i) => {
    for (const m of line.matchAll(re)) report({ rule: name, id, source, severity, scope, line: i + 1, message: message(m), suggestion });
  });
  rule('negation_assertion', 'VOICE-STRUCT-01', 'LLM-INSTRUCTIONS.md §5', 'warning', /\b(?:is|are|was|were)n['’]?t\b[^.!?\n]{0,60}[.;—–-]\s*(?:it|they|this)['’]?(?:s| is| are)\b/gi, () => 'negation-then-assertion ("X isn’t Y. It’s Z")', 'state the point directly');
  rule('negation_assertion', 'VOICE-STRUCT-02', 'LLM-INSTRUCTIONS.md §5', 'warning', /\bwe (?:don['’]?t|do not) just\b/gi, () => '"we don’t just" upgrade', 'state what Skillit does');
  rule('negative_contraction', 'VOICE-STYLE-01', 'voice/brand-voice.md › Lists and links', 'warning', /\b(?:can|don|won|doesn|isn|aren|wasn|weren|didn|shouldn|wouldn|couldn|hasn|haven)['’]t\b/gi, (m) => `negative contraction "${m[0]}"`, 'write it out: "cannot", "do not"');
  rule('exclamation', 'VOICE-STYLE-02', 'voice/brand-voice.md › Writing style', 'warning', /[A-Za-z)]!+(?=\s|$)/g, () => 'exclamation mark', 'calm authority: end with a period');
  rule('link_text_here', 'VOICE-STYLE-03', 'components/links.md', 'error', /\[(?:click )?here\]\(/gi, () => 'link text "here"', 'describe the destination');
  rule('all_caps', 'HARD-05', 'LLM-INSTRUCTIONS.md §1.5', 'warning', /(?<![-\w.])[A-Z]{4,}(?![-\w.])/g, (m) => `all caps "${m[0]}"`, 'sentence case; acronyms are fine');
  rule('unsourced_metric', 'VOICE-CLAIM-01', 'brand/narrative.md › Metric-source policy', 'warning', /(?<![-\w.])\d[\d,.]*\s?(?:%|x\b(?!\s?\d)|×(?!\s?\d)|percent\b|hours?\b|days?\b|times\b)/gi, (m) => `figure "${m[0].trim()}" with no source on this line`, 'add the approved source, date, cohort and owner, or cut it');
  // drop false positives that the rules above cannot express in a regex
  for (let i = findings.length - 1; i >= 0; i--) {
    const f = findings[i];
    if (f.scope !== scope) continue;
    const line = lines[f.line - 1] || '';
    if (f.rule === 'all_caps' && ACRONYMS.has(f.message.match(/"(.+)"/)[1])) findings.splice(i, 1);
    else if (f.rule === 'unsourced_metric' && /\bsource:|\[\^\w+\]/i.test(line)) findings.splice(i, 1);
  }
  lines.forEach((line, i) => {
    const h = line.match(/^#{1,6}\s+(.+)$/);
    if (!h) return;
    const words = h[1].split(/\s+/).slice(1).filter((w) => /^[A-Za-z]{4,}$/.test(w) && !ACRONYMS.has(w));
    if (words.length >= 2 && words.every((w) => /^[A-Z][a-z]/.test(w))) report({ rule: 'title_case', id: 'HARD-05', source: 'LLM-INSTRUCTIONS.md §1.5', severity: 'warning', scope, line: i + 1, message: `heading looks title case: "${h[1]}"`, suggestion: 'sentence case; keep proper nouns' });
  });
  if (channelName) lintChannel(raw, lines, scope);
}

function activeChannel() {
  if (!channelName) return null;
  const all = loadJson5('voice/channels.json5', 'channels') || {};
  if (!all[channelName]) throw new Error(`unknown channel "${channelName}"; choose from ${Object.keys(all).join(', ')}`);
  return all[channelName];
}
function lintChannel(raw, lines, scope) {
  const ch = activeChannel();
  const src = `voice/channels.json5 › ${channelName}`;
  const fail = (rule, item, extra) => report({ rule, id: item.id, source: `${src} (${item.source})`, severity: item.law ? 'error' : 'warning', scope, ...extra });
  for (const field of ch.fields || []) {
    lines.forEach((line, i) => {
      const m = line.match(new RegExp(`^\\s*${escapeRe(field.label)}(?:\\s*\\d+)?\\s*:\\s*(.*)$`, 'i'));
      if (m && [...m[1].trim()].length > field.max) fail('channel_length', field, { line: i + 1, message: `${field.label} is ${[...m[1].trim()].length} characters; the limit is ${field.max}`, suggestion: 'shorten it' });
    });
  }
  const body = maskComments(raw).trim();
  if (ch.max_chars && [...body].length > ch.max_chars.max) fail('channel_length', ch.max_chars, { message: `${[...body].length} characters; the limit is ${ch.max_chars.max}`, suggestion: 'cut it, or link to a longer piece' });
  if (ch.fold && [...body].length > ch.fold.chars) report({ rule: 'channel_fold', id: ch.fold.id, source: `${src} (${ch.fold.source})`, severity: 'info', scope, message: `readers see this much before "see more": "${[...body].slice(0, ch.fold.chars).join('').replace(/\s+/g, ' ')}"`, suggestion: 'make sure the point lands before the cut' });
  for (const req of ch.required || []) {
    if (!new RegExp(req.pattern, 'i').test(body)) fail('channel_required', req, { message: req.message, suggestion: 'add it' });
  }
  const quote = loadJson5('voice/channels.json5', 'testimonials');
  if (ch.scope === 'external' && quote) {
    lines.forEach((line, i) => {
      const isQuote = /^>\s*\S/.test(line) || /[“"][^”"]{25,}[”"]\s*[—–-]\s*[A-Z]/.test(line);
      const nearby = raw.split('\n').slice(Math.max(0, i - 3), i + 4).join('\n');
      if (isQuote && !/<!--\s*consent:/i.test(nearby)) report({ rule: 'testimonial_consent', id: quote.id, source: `voice/channels.json5 (${quote.source})`, severity: 'warning', scope, line: i + 1, message: 'quote with no consent note within three lines', suggestion: 'add <!-- consent: who, how, date --> and disclose any paid or unexpected connection' });
    });
  }
}

// Applied after every file is checked: channel severities, then approved exceptions.
function applyPolicy() {
  const ch = channelName ? activeChannel() : null;
  for (let i = findings.length - 1; i >= 0; i--) {
    const f = findings[i];
    if (!ch) continue;
    if (f.rule === 'unsourced_metric' && ch.claims) f.severity = ch.claims;
    const sev = ch.severity?.[f.rule];
    if (sev === 'off') findings.splice(i, 1);
    else if (sev) f.severity = sev;
  }
  const exceptions = new Map((loadJson5('docs/exceptions.json5', 'exceptions') || []).map((e) => [e.id, e]));
  for (const a of allows) {
    const where = { scope: a.scope, line: a.line };
    const exc = exceptions.get(a.exc);
    if (UNWAIVABLE.test(a.rule)) { report({ rule: 'exception_invalid', severity: 'error', ...where, message: `${a.rule} is a legal or platform limit and cannot be waived` }); continue; }
    if (!exc) { report({ rule: 'exception_invalid', severity: 'error', ...where, message: `${a.exc} is not in docs/exceptions.json5`, suggestion: 'get the exception approved and add it to the register first' }); continue; }
    if (exc.rule !== a.rule) { report({ rule: 'exception_invalid', severity: 'error', ...where, message: `${a.exc} covers ${exc.rule}, not ${a.rule}` }); continue; }
    if (exc.review_by < today) { report({ rule: 'exception_expired', severity: 'error', ...where, message: `${a.exc} was due for review on ${exc.review_by}`, suggestion: 'renew it in docs/exceptions.json5 or fix the finding' }); continue; }
    for (let i = findings.length - 1; i >= 0; i--) {
      const f = findings[i];
      if (f.scope === a.scope && f.id === a.rule && (f.line === a.line || f.line === a.line + 1)) { findings.splice(i, 1); a.used = true; }
    }
    if (!a.used) report({ rule: 'exception_unused', severity: 'warning', ...where, message: `bds-allow ${a.rule} ${a.exc} skips nothing`, suggestion: 'remove the comment' });
  }
}

// =================================================================
// hue-family heuristic
// =================================================================
function rgb(h) {
  let s = h.replace('#', '');
  if (s.length === 3) s = s.split('').map((c) => c + c).join('');
  return { r: parseInt(s.slice(0, 2), 16), g: parseInt(s.slice(2, 4), 16), b: parseInt(s.slice(4, 6), 16) };
}
function sameHueFamily(a, b) {
  const A = rgb(a), B = rgb(b);
  const cdom = (x) => (x.r === Math.max(x.r, x.g, x.b)) ? 'r' : (x.g === Math.max(x.r, x.g, x.b)) ? 'g' : 'b';
  return cdom(A) === cdom(B);
}
function hueName(h) {
  const { r, g, b } = rgb(h);
  if (r >= g && r >= b) return g > b ? 'orange/yellow' : 'magenta';
  if (g >= r && g >= b) return 'green';
  return 'blue';
}

// =================================================================
// Path expansion for external mode
// =================================================================
function expandPath(p) {
  // Paths are relative to where the command runs; repository-relative paths still work.
  const full = existsSync(resolve(p)) ? resolve(p) : resolve(repo, p);
  if (!existsSync(full)) {
    report({ rule: 'path_missing', severity: 'error', scope: p, message: 'path does not exist' });
    return [];
  }
  const st = statSync(full);
  if (st.isFile()) return [full];
  if (!st.isDirectory()) return [];
  const out = [];
  for (const entry of readdirSync(full, { withFileTypes: true })) {
    const ep = join(full, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', 'dist', 'build', '.next', '.worktrees', 'tmp', 'vendor', '.venv'].includes(entry.name)) continue;
      out.push(...expandPath(ep));
    } else out.push(ep);
  }
  return out;
}

// =================================================================
// MAIN
// =================================================================
const frozenLegacyPaths = checkLegacyIcons(repo, report);

if (internalMode) {
  lintInternal();
} else {
  const files = [];
  for (const a of pathArgs) files.push(...expandPath(a));
  const seen = new Set();
  for (const f of files.filter((f) => { if (seen.has(f)) return false; seen.add(f); return true; })) {
    if (copyMode) { if (/\.(md|txt)$/i.test(f)) lintCopyFile(f); continue; }
    if (/\.(css|scss|html|htm|js|mjs|ts|jsx|tsx|svg|md)$/i.test(f)) {
      lintExternalFile(f);
    }
  }
}

applyPolicy();

// =================================================================
// Output
// =================================================================
for (const f of findings) {
  const loc = f.line ? `${f.scope}:${f.line}` : f.scope || 'self';
  const sug = f.suggestion ? `  →  ${f.suggestion}` : '';
  const id = f.id ? ` [${f.id}]` : '';
  console.log(`${f.severity.padEnd(7)} ${f.rule.padEnd(28)} ${loc.padEnd(40)} ${f.message}${id}${sug}`);
}
const errors = findings.filter((f) => f.severity === 'error').length;
const warnings = findings.filter((f) => f.severity === 'warning').length;
const infos = findings.filter((f) => f.severity === 'info').length;
console.log(`\nbds lint ${bdsVersion() ?? ''}: ${errors} error · ${warnings} warning · ${infos} info (${findings.length} total)`);

if (wantsJson) {
  // emit parseable JSON to stderr delimited by sentinel lines so consumers can
  // split on them without depending on exact byte positions
  console.error('@bds-lint-json-begin');
  console.error(JSON.stringify({ mode: internalMode ? 'internal' : copyMode ? 'copy' : 'external', channel: channelName, bds_version: bdsVersion(), checked_at: new Date().toISOString(), counts: { error: errors, warning: warnings, info: infos }, findings }, null, 2));
  console.error('@bds-lint-json-end');
}

if (errors > 0) process.exit(1);
if (warnings > 0) process.exit(2);
process.exit(0);
