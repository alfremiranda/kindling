#!/usr/bin/env node
// Verifies the device cascade of the generated dist/tokens.css: that the Layout tokens are emitted
// mobile-first (10 D1) AND that every real viewport width and every forced `data-device` resolves each
// Layout token to the value its mode actually has (10 D8, 05 F36, F37).
//
// It works from the real generated file and an independent source of truth: expected per-mode values are
// read straight from source/layout.json and resolved through source/primitives.json, not from anything the
// build computed. Then the cascade is simulated the way a browser does it (media match, specificity, source
// order) at widths either side of every breakpoint, for no forced device and for each forced device.
//
// Not a browser test: happy-dom (this repo's existing test environment) does not evaluate @media queries
// against a simulated viewport at all -- matchMedia() never matches and the @media rule never applies, so a
// happy-dom test would pass whether or not the emission is right, which is exactly the failure mode this
// check exists to prevent. CSS specificity and the cascade are spec algorithms, not engine behaviour (MDN: a
// @media wrapper itself contributes nothing to the specificity of the selector it wraps), so they are
// computed directly -- same shape as icon-a11y-3: parse real output, compute the real answer, no pinned
// literals. A real-Chromium spot check of the same claims is recorded with each change to build.mjs.
//
// What it guards, and why each is not vacuous:
//   shape      no `max-width` in the file; the base :root carries the smallest breakpoint's values; one
//              `@media (min-width: <breakpoint>)` block per larger mode, ascending. (The old desktop-base +
//              max-width emission fails this.)
//   cascade    unforced, every width resolves to the mode whose range it is in, including the widths just
//              under a breakpoint, where a `max-width: N.98px` / `min-width: N` pair leaves a gap.
//   override   forced, every width resolves to the forced mode's values, including a forced mode that is not
//              the one the real width would pick. A forced block that lists only the tokens differing from
//              one neighbour leaks the other mode's value here (a token equal in tablet and desktop but not
//              mobile, forced to tablet at a mobile width).
//   exercised  the run must contain at least one width/force pair where the media blocks and the forced block
//              disagree, or the override check proves nothing and the guard fails as vacuous.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const pkg = resolve(here, '..');
const repoRoot = resolve(pkg, '../..');
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const cssText = readFileSync(join(pkg, 'dist/tokens.css'), 'utf8');
const configPath = join(repoRoot, 'kindling.config.json');
const P = existsSync(configPath) ? readJson(configPath).prefix : 'ds';
const primitives = readJson(join(pkg, 'source/primitives.json'));
const semantic = readJson(join(pkg, 'source/semantic.json'));
const layout = readJson(join(pkg, 'source/layout.json'));
const modes = layout.$extensions.kindling.modes;

const failures = [];
const fail = (msg) => failures.push(msg);

// ---------- expected values, from source ----------
const at = (tree, path) => path.reduce((n, k) => n?.[k], tree);
function resolveValue(v, depth = 0) {
  if (depth > 8) throw new Error(`alias chain too deep at ${v}`);
  if (typeof v === 'string' && /^\{[^}]+\}$/.test(v)) {
    const path = v.slice(1, -1).split('.');
    const node = at(primitives, path) ?? at(semantic, path);
    if (!node || !('$value' in node)) throw new Error(`cannot resolve ${v} from primitives or semantic`);
    return resolveValue(node.$value, depth + 1);
  }
  return v;
}
const layoutTokens = []; // { name, byMode: { mode: string } }
(function walk(node, path) {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && '$value' in v) {
      const perMode = v.$extensions?.kindling?.modes ?? {};
      const byMode = {};
      for (const m of modes) byMode[m] = String(resolveValue(m in perMode ? perMode[m] : v.$value));
      layoutTokens.push({ name: `--${P}-${[...path, k].join('-')}`, byMode });
    } else if (v && typeof v === 'object') walk(v, [...path, k]);
  }
})(layout, []);

const bp = {};
for (const m of modes) {
  const t = layoutTokens.find((x) => x.name === `--${P}-layout-breakpoint-${m}`);
  if (!t) fail(`no layout/breakpoint/${m} token in source/layout.json -- cannot derive the ranges`);
  else bp[m] = Number(t.byMode[m]);
}
if (failures.length) finish();
const ordered = [...modes].sort((a, b) => bp[a] - bp[b]); // smallest first: mobile, tablet, desktop
const baseMode = ordered[0];
const modeAt = (w) => [...ordered].reverse().find((m) => w >= bp[m]) ?? baseMode;

// ---------- parse the generated file ----------
const stripped = cssText.replace(/\/\*[\s\S]*?\*\//g, '');
const matchBrace = (s, open) => {
  let d = 0;
  for (let k = open; k < s.length; k++) {
    if (s[k] === '{') d++;
    else if (s[k] === '}' && --d === 0) return k;
  }
  throw new Error('unbalanced braces in tokens.css');
};
const declsOf = (body) => [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]);
const rules = []; // { media, selector, decls, order }
{
  let order = 0;
  for (let i = 0; i < stripped.length; ) {
    const open = stripped.indexOf('{', i);
    if (open === -1) break;
    const head = stripped.slice(i, open).trim();
    const close = matchBrace(stripped, open);
    if (head.startsWith('@media')) {
      const inner = stripped.slice(open + 1, close);
      for (let j = 0; j < inner.length; ) {
        const o = inner.indexOf('{', j);
        if (o === -1) break;
        const c = matchBrace(inner, o);
        rules.push({ media: head, selector: inner.slice(j, o).trim(), decls: declsOf(inner.slice(o + 1, c)), order: order++ });
        j = c + 1;
      }
    } else {
      rules.push({ media: null, selector: head, decls: declsOf(stripped.slice(open + 1, close)), order: order++ });
    }
    i = close + 1;
  }
}

/** MDN's specificity algorithm, as a single comparable number: (#id, .class/[attr]/:pseudo-class, element). */
function specificity(selector) {
  let rest = selector;
  const a = (rest.match(/#[\w-]+/g) ?? []).length;
  rest = rest.replace(/#[\w-]+/g, '');
  const classy = /(\.[\w-]+)|(\[[^\]]*\])|(:[\w-]+(\([^)]*\))?)/g;
  const b = (rest.match(classy) ?? []).length;
  rest = rest.replace(classy, '');
  const c = (rest.match(/[a-zA-Z][\w-]*/g) ?? []).length;
  return a * 10000 + b * 100 + c;
}

// ---------- shape (10 D1) ----------
// Only a media query counts: a token may be named max-width (tooltip/max-width, a width cap), which is not an override.
if (/@media[^{]*max-width/.test(stripped)) fail('tokens.css contains a `max-width` media query: 10 D1 says base is mobile and `@media (min-width)` adds larger devices, never `max-width` overrides that undo desktop rules');
const deviceMedia = rules.filter((r) => r.media && /-width/.test(r.media) && r.selector === ':root');
const mins = deviceMedia.map((r) => Number(r.media.match(/^@media \(min-width:\s*([\d.]+)px\)$/)?.[1]));
if (mins.some((n) => Number.isNaN(n))) fail(`a width @media block is not a bare \`(min-width: Npx)\`: ${deviceMedia.map((r) => r.media).join(' | ')}`);
else if (JSON.stringify(mins) !== JSON.stringify(ordered.slice(1).map((m) => bp[m]))) {
  fail(`expected one \`@media (min-width)\` block per larger mode at ${JSON.stringify(ordered.slice(1).map((m) => bp[m]))} in ascending order, found ${JSON.stringify(mins)}`);
}
{
  const base = new Map(rules.filter((r) => !r.media && r.selector === ':root').flatMap((r) => r.decls));
  for (const t of layoutTokens) {
    if (!base.has(t.name)) fail(`${t.name} is not declared in the base :root`);
    else if (base.get(t.name) !== t.byMode[baseMode]) fail(`base :root has ${t.name}: ${base.get(t.name)}, but the ${baseMode} value (the mobile-first base) is ${t.byMode[baseMode]}`);
  }
}
for (const m of ordered) {
  if (!rules.some((r) => r.selector === `:root[data-device="${m}"]` && r.decls.length > 0)) fail(`:root[data-device="${m}"] is missing or declares nothing -- a forced device would force no values at all`);
}

// ---------- cascade ----------
const mediaMatches = (media, w) => {
  if (!media) return true;
  const conds = [...media.matchAll(/\((min|max)-width:\s*([\d.]+)px\)/g)];
  if (conds.length === 0) return false; // e.g. prefers-reduced-motion: not a width query, not what is being resolved
  return conds.every(([, kind, n]) => (kind === 'min' ? w >= Number(n) : w <= Number(n)));
};
function resolveAt(w, forced) {
  const winner = new Map();
  for (const r of rules) {
    if (!mediaMatches(r.media, w)) continue;
    const forcedMatch = r.selector.match(/^:root\[data-device="([\w-]+)"\]$/);
    if (!(r.selector === ':root' || (forcedMatch && forcedMatch[1] === forced))) continue;
    const sp = specificity(r.selector);
    for (const [prop, value] of r.decls) {
      const cur = winner.get(prop);
      if (!cur || sp > cur.sp || (sp === cur.sp && r.order > cur.order)) winner.set(prop, { value, sp, order: r.order });
    }
  }
  return (prop) => winner.get(prop)?.value;
}

// Widths either side of every breakpoint, plus a fractional pair, plus the extremes.
const widths = new Set([0, 1, 320, 3840]);
for (const m of ordered.slice(1)) for (const d of [1, 0.5, 0.02, 0.01, 0.001]) { widths.add(bp[m] - d); widths.add(bp[m]); widths.add(bp[m] + d); }
let exercised = 0;
let cases = 0;
const seen = new Set();
const report = (msg) => { if (!seen.has(msg)) { seen.add(msg); fail(msg); } };
for (const w of [...widths].sort((a, b) => a - b)) {
  for (const forced of [null, ...modes]) {
    const expectMode = forced ?? modeAt(w);
    const got = resolveAt(w, forced);
    cases++;
    for (const t of layoutTokens) {
      const want = t.byMode[expectMode];
      const have = got(t.name);
      if (have !== want) {
        report(forced
          ? `data-device="${forced}" at a ${w}px viewport: ${t.name} resolves to ${have}, not the ${forced} value ${want} (10 D8, 05 F36)`
          : `no forced device at a ${w}px viewport (${expectMode}): ${t.name} resolves to ${have}, not ${want}`);
      }
    }
    // Exercised when the forced mode is not the mode the real width would pick AND some token differs between them.
    if (forced && forced !== modeAt(w) && layoutTokens.some((t) => t.byMode[forced] !== t.byMode[modeAt(w)])) exercised++;
  }
}
if (exercised === 0) fail('vacuous: no width/forced-device pair in this run has the media blocks and the forced block disagreeing, so the override was never tested');

finish(cases, exercised);

function finish(cases = 0, exercised = 0) {
  for (const f of failures.slice(0, 40)) console.error('✗ ' + f);
  if (failures.length > 40) console.error(`… and ${failures.length - 40} more`);
  console.log(`device cascade: ${failures.length} failures · ${layoutTokens.length} layout tokens · ${cases} width × forced-device cases (${exercised} with a conflicting real width)`);
  if (failures.length) process.exit(1);
}
