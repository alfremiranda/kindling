#!/usr/bin/env node
// Verifies the theme cascade of the generated dist/tokens.css for a light island inside a dark subtree:
//   <html data-theme="dark"> ... <div data-theme="light"> ... </div>
// Custom properties inherit, so the island resolves a mode-sensitive token to the dark value unless the
// `[data-theme="light"]` rule re-declares the light one. `color-scheme: light` alone, which the file used to
// emit for it, repaints native controls and nothing that reads a token.
//
// Works from the real generated file, no pinned literals: the light values are what the :root base carries,
// the dark values are what [data-theme="dark"] carries, and the cascade (declaration on the element, else
// inherited from the parent) is computed for three chains:
//   island      html[dark] > div[light]   every mode-sensitive token must resolve to its light value
//   dark        html[dark]                every mode-sensitive token must resolve to its dark value
//   dark-island html[light] > div[dark]   the mirror, so the fix is not a light-only special case
//   exercised   at least one token must differ between the modes, or the check proves nothing and fails as vacuous
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const pkg = resolve(here, '..');
const repoRoot = resolve(pkg, '../..');
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const configPath = join(repoRoot, 'kindling.config.json');
const P = existsSync(configPath) ? readJson(configPath).prefix : 'ds';
const modes = readJson(join(pkg, 'source/semantic.json')).$extensions.kindling.modes;
const css = readFileSync(join(pkg, 'dist/tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

const failures = [];
const fail = (msg) => failures.push(msg);

// Top-level rules only: a depth-aware walk, so the `:root` inside an @media block is not mistaken for the base.
function topLevelRules(text) {
  const rules = [];
  let depth = 0, start = 0, head = '';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '{') { if (depth === 0) { head = text.slice(start, i).trim(); start = i + 1; } depth++; }
    else if (c === '}') { depth--; if (depth === 0) { if (!head.startsWith('@')) rules.push({ selectors: head.split(',').map((s) => s.trim()), body: text.slice(start, i) }); start = i + 1; } }
  }
  return rules;
}
const decls = (body) => new Map([...body.matchAll(/^\s*(--[\w-]+)\s*:\s*([^;]+);/gm)].map((m) => [m[1], m[2].trim()]));
const mergeFor = (selector) => {
  const out = new Map();
  for (const r of topLevelRules(css)) if (r.selectors.includes(selector)) for (const [k, v] of decls(r.body)) out.set(k, v);
  return out;
};

const root = mergeFor(':root');
const byMode = Object.fromEntries(modes.map((m) => [m, mergeFor(`[data-theme="${m}"]`)]));
const [defaultMode, ...otherModes] = modes;

// the mode-sensitive tokens: those a non-default mode re-declares to a different value than the base
const sensitive = new Set();
for (const m of otherModes) for (const [k, v] of byMode[m]) if (root.get(k) !== v) sensitive.add(k);
if (sensitive.size === 0) fail('exercised: no token differs between modes, so the island check is vacuous');

// resolve a custom property on a chain of data-theme values, outermost first: the nearest declaration wins,
// else the value is inherited, else it comes from the :root base
function resolveOn(chain, name) {
  for (let i = chain.length - 1; i >= 0; i--) { const d = byMode[chain[i]]?.get(name); if (d !== undefined) return d; }
  return root.get(name);
}
const expectedIn = (mode, name) => byMode[mode].get(name) ?? root.get(name);
const check = (label, chain, mode) => {
  for (const name of sensitive) {
    const got = resolveOn(chain, name), want = expectedIn(mode, name);
    if (got !== want) fail(`${label}: ${name} resolves to ${got}, expected the ${mode} value ${want}`);
  }
};

for (const other of otherModes) {
  check(`island (${defaultMode} inside ${other})`, [other, defaultMode], defaultMode);
  check(`${other} alone`, [other], other);
  check(`${other} island (${other} inside ${defaultMode})`, [defaultMode, other], other);
}
check(`${defaultMode} alone`, [defaultMode], defaultMode);

// the default-mode rule must carry the tokens as custom properties of the configured prefix
for (const name of sensitive) if (!name.startsWith(`--${P}-`)) fail(`${name} does not use the --${P}- prefix`);

if (failures.length) {
  console.error(`theme island: ${failures.length} failure(s)`);
  for (const f of failures.slice(0, 20)) console.error('  FAIL ' + f);
  if (failures.length > 20) console.error(`  ... and ${failures.length - 20} more`);
  process.exit(1);
}
console.log(`theme island: ${sensitive.size} mode-sensitive tokens resolve to their own mode in every nesting of ${modes.join(' and ')}`);
