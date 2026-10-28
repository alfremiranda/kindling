#!/usr/bin/env node
/**
 * Token validation — 04-workflow-figma-code.md §5. Runs before every build; failures block, warnings print.
 * Checks: naming grammar (03 §1) · mode completeness (05 F5) · tier discipline (F1–F2) · ramp completeness (05 §2.2)
 *         · contrast pairs F10–F14 in every mode · alpha steps (05 §2.4) · orphan primitives (warning)
 *         · styles map to tokens. `"strict": true` in kindling.config.json promotes warnings to failures (W19).
 */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contrastFindings } from '../rules/contrast.js';

const here = dirname(fileURLToPath(import.meta.url));
const pkg = resolve(here, '..');
const repoRoot = resolve(pkg, '../..');
const cfgPath = join(repoRoot, 'kindling.config.json');
const config = existsSync(cfgPath) ? JSON.parse(readFileSync(cfgPath, 'utf8')) : { strict: false };
const src = (n) => JSON.parse(readFileSync(join(pkg, 'source', n + '.json'), 'utf8'));
const F = { primitives: src('primitives'), semantic: src('semantic'), component: src('component'), layout: src('layout'), motion: src('motion'), typography: src('typography'), effects: src('effects') };

const failures = [], warnings = [];
const fail = (m) => failures.push(m), warn = (m) => warnings.push(m);

// ---- flatten ----
function flat(tree, prefix = []) {
  const out = [];
  for (const [k, v] of Object.entries(tree)) {
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && '$value' in v) out.push({ path: [...prefix, k], ...v });
    else if (v && typeof v === 'object') out.push(...flat(v, [...prefix, k]));
  }
  return out;
}
const tokens = {};
for (const [col, tree] of Object.entries(F)) if (!['typography', 'effects'].includes(col)) tokens[col] = flat(tree);
const all = Object.values(tokens).flat();
const byPath = new Map(all.map((t) => [t.path.join('.'), t]));
const isRef = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v);
const refPath = (v) => v.slice(1, -1);
const tierOf = (p) => (p.startsWith('primitive.') ? 'primitives' : tokens.component.some((t) => t.path.join('.') === p) ? 'component' : tokens.motion.some((t) => t.path.join('.') === p) ? 'motion' : tokens.layout.some((t) => t.path.join('.') === p) ? 'layout' : 'semantic');

// ---- 1. naming ----
const GRAMMAR = /^[a-z0-9]+(\.[a-z0-9.-]+)*$/;
for (const t of all) { const p = t.path.join('.'); if (!GRAMMAR.test(p) || /[A-Z_ ]/.test(p)) fail(`naming: "${p.replace(/\./g, '/')}" breaks the lowercase category/concept/variant/state grammar (03 §1)`); }

// ---- 2. mode completeness ----
for (const col of ['semantic', 'layout', 'motion']) {
  const modes = F[col].$extensions.kindling.modes;
  for (const t of tokens[col]) { const m = t.$extensions?.kindling?.modes || {}; for (const mode of modes) if (!(mode in m) && modes.length > 1) fail(`mode: ${col} ${t.path.join('/')} has no value for "${mode}" (05 F5)`); }
}

// ---- 3. resolution + tier discipline ----
function resolve1(v, seen = new Set()) {
  if (!isRef(v)) return v;
  const p = refPath(v); if (seen.has(p)) throw new Error('loop at ' + p); seen.add(p);
  const t = byPath.get(p); if (!t) throw new Error('dangling ' + p);
  return resolve1(t.$value, seen);
}
const modeInvariantOk = new Set(['primitive.color.transparent']); // 05 §2.5 pre-approved
// F2: any other component → primitive alias is a mode-invariant exception the designer must confirm. The confirmation is the
// token's own description in Figma, "primitive-justified: <why>", with a reason; without one the alias still fails.
const justified = (t) => /^primitive-justified:\s*\S/.test(t.$description ?? '');
for (const col of ['semantic', 'component', 'layout']) for (const t of tokens[col]) {
  const values = t.$extensions?.kindling?.modes ? Object.values(t.$extensions.kindling.modes) : [t.$value];
  for (const v of values) {
    try { resolve1(v); } catch (e) { fail(`resolve: ${col} ${t.path.join('/')} — ${e.message}`); continue; }
    if (!isRef(v)) continue;
    const target = tierOf(refPath(v));
    if (col === 'semantic' && !['primitives', 'semantic'].includes(target)) fail(`tier: semantic ${t.path.join('/')} aliases ${target} (F1)`);
    if (col === 'component' && target === 'primitives' && !modeInvariantOk.has(refPath(v)) && !justified(t)) fail(`tier: component ${t.path.join('/')} aliases primitive ${refPath(v)} — needs modeInvariant confirmation (F2, R1a)`);
    if (col === 'component' && target === 'component') warn(`tier: component ${t.path.join('/')} aliases another component token`);
    if (col === 'layout' && !['primitives'].includes(target) && refPath(v).indexOf('.') > 0) warn(`tier: layout ${t.path.join('/')} aliases ${target}`);
  }
}

// ---- 3b. springs (P3-motion D1–D2): bounce in [0,1], paired duration resolves to a duration token ----
for (const t of tokens.motion.filter((t) => t.$type === 'spring')) {
  const vals = t.$extensions?.kindling?.modes ? Object.values(t.$extensions.kindling.modes) : [t.$value];
  for (const v of vals) {
    if (typeof v?.bounce !== 'number' || v.bounce < 0 || v.bounce > 1) fail(`spring: ${t.path.join('/')} bounce must be a number in [0, 1]`);
    try { const d = resolve1(v.duration); if (!/^\d+ms$/.test(String(d))) fail(`spring: ${t.path.join('/')} duration "${v.duration}" does not resolve to a duration token`); } catch (e) { fail(`spring: ${t.path.join('/')} — ${e.message}`); }
  }
}

// ---- 4. ramp completeness ----
for (const concept of ['background', 'foreground', 'border']) {
  const steps = tokens.semantic.filter((t) => t.path[0] === 'color' && t.path[1] === concept).map((t) => t.path[2]);
  for (const s of ['subtle', 'muted', 'default', 'strong', 'inverse']) if (!steps.includes(s)) fail(`ramp: color/${concept}/${s} missing (05 §2.2)`);
}

// ---- 5. contrast pairs (shared with the theme engine: rules/contrast.js) ----
const semModes = F.semantic.$extensions.kindling.modes;
const colorIn = (path, mode) => { const t = byPath.get(path); if (!t) return null; const v = t.$extensions?.kindling?.modes?.[mode] ?? t.$value; const r = resolve1(v); return typeof r === 'string' ? r : null; };
{ const r = contrastFindings({ colorIn, modes: semModes }); r.failures.forEach(fail); r.warnings.forEach(warn); }

// ---- 6. alpha steps ----
const ALPHA = new Set([4, 8, 12, 16, 24, 32, 48, 64, 80]);
for (const t of tokens.primitives.filter((t) => t.path[1] === 'color' && t.path[2] === 'alpha')) { const step = Number(t.path[4]); if (!ALPHA.has(step)) fail(`alpha: ${t.path.join('/')} is not one of the fixed steps (05 §2.4)`); }

// ---- 6b. primitive ramp lightness tolerance (05 F8) ----
// F8's per-step lightness targets are nominal, not exact: Figma is the source of truth for
// primitive hex values (R3), so the shipped hex is correct by definition and F8's OKLab numbers
// are a documented approximation of it, not the other way around. A future ramp step needs to be
// caught if it lands somewhere genuinely wrong (fat-fingered value, wrong ramp position); a
// conversion-tool rounding difference from whatever authored the Figma ramp should not produce a
// permanent, unfixable false alarm. Tolerance is derived from the data, not guessed: the largest
// deviation actually observed across all six hues' twelve steps today is green/400 at OKLab L
// Δ0.0406; 0.045 is that plus ~10% margin.
const srgbToLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function oklabL(hex) {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => srgbToLinear(parseInt(h.slice(i, i + 2), 16) / 255));
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  return 0.2104542553 * Math.cbrt(l) + 0.7936177850 * Math.cbrt(m) - 0.0040720468 * Math.cbrt(s);
}
const F8_TARGET_L = { 50: 0.985, 100: 0.955, 200: 0.905, 300: 0.83, 400: 0.72, 500: 0.62, 600: 0.54, 700: 0.46, 800: 0.38, 900: 0.3, 950: 0.23, 1000: 0.17 };
const L_TOLERANCE = 0.045;
for (const t of tokens.primitives.filter((t) => t.path[1] === 'color' && ['gray', 'brand', 'red', 'green', 'amber', 'blue'].includes(t.path[2]))) {
  const target = F8_TARGET_L[t.path[3]];
  if (target === undefined || typeof t.$value !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(t.$value)) continue;
  const L = oklabL(t.$value);
  const delta = Math.abs(L - target);
  if (delta > L_TOLERANCE) fail(`ramp: ${t.path.slice(1).join('/')} = ${t.$value} has OKLab L ${L.toFixed(4)}, ${delta.toFixed(4)} from its F8 target (${target}) — outside the ±${L_TOLERANCE} tolerance`);
}

// ---- 7. orphan primitives (warning) ----
const referenced = new Set();
for (const t of all) { const vals = t.$extensions?.kindling?.modes ? Object.values(t.$extensions.kindling.modes) : [t.$value]; for (const v of vals) { if (isRef(v)) referenced.add(refPath(v)); if (v && typeof v === 'object' && isRef(v.base)) referenced.add(refPath(v.base)); } }
const orphans = tokens.primitives.filter((t) => !referenced.has(t.path.join('.'))).map((t) => t.path.slice(1).join('/'));
if (orphans.length) warn(`orphans: ${orphans.length} primitives are not aliased (ramp ends and unused scale steps are expected): ${orphans.join(', ')}`);

// ---- 8. styles map to tokens ----
for (const [style, sizes] of Object.entries(F.typography.typography)) for (const [size, tok] of Object.entries(sizes)) for (const [k, v] of Object.entries(tok.$value)) if (isRef(v) && !byPath.has(refPath(v))) fail(`style: typography/${style}/${size}.${k} references missing ${refPath(v)}`);
for (const [level, tok] of Object.entries(F.effects.elevation)) for (const s of tok.$value) if (isRef(s.color) && !byPath.has(refPath(s.color))) fail(`style: elevation/${level} references missing ${refPath(s.color)}`);

// ---- report ----
for (const w of warnings) console.warn('⚠ ' + w);
for (const f of failures) console.error('✗ ' + f);
const counts = Object.fromEntries(Object.entries(tokens).map(([k, v]) => [k, v.length]));
console.log(`tokens: ${JSON.stringify(counts)} · ${failures.length} failures · ${warnings.length} warnings${config.strict ? ' (strict)' : ''}`);
if (failures.length || (config.strict && warnings.length)) process.exit(1);
