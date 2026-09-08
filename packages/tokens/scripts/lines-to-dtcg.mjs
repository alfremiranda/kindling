#!/usr/bin/env node
/**
 * lines-to-dtcg — transport fallback for `sync-figma-tokens`.
 *
 * The sync skill's `use_figma` read script emits one compact line per variable:
 *   #<Collection>|<mode1>,<mode2>
 *   <path>|<c|n|s|b|t|e>|<value per mode…>[|description]
 * Values: hex colour, number, string, "{alias/path}", "EXPR:COMPOSE_COLOR:{base},<opacity%>",
 * seconds (t), or a Figma easing JSON (e). This script turns those lines into DTCG JSON,
 * one file per collection, exactly as 04-workflow-figma-code.md §2.1 step 3 describes.
 *
 * Usage: node scripts/lines-to-dtcg.mjs <lines.txt…> --out source/
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const outDir = outIdx >= 0 ? args[outIdx + 1] : 'source';
const inputs = args.filter((a, i) => a !== '--out' && i !== outIdx + 1);
mkdirSync(outDir, { recursive: true });

const TYPE = { c: 'color', n: 'number', s: 'string', b: 'boolean', t: 'duration', e: 'cubicBezier' };
// Primitives live under the `primitive` group in the merged DTCG tree (03 N5b: `--<prefix>-primitive-…`),
// so an alias that points at a primitive path is rewritten to `{primitive.…}`. Two passes: collect, then convert.
const primitivePaths = new Set();
for (const file of inputs) { let inPrim = false; for (const line of readFileSync(file, 'utf8').split('\n')) { if (line.startsWith('#')) { inPrim = line.startsWith('#Primitives|'); continue; } if (inPrim && line.trim()) primitivePaths.add(line.split('|')[0]); } }
const ref = (s) => { const p = s.slice(1, -1); return '{' + (primitivePaths.has(p) ? 'primitive.' : '') + p.replace(/\//g, '.') + '}'; };
const round = (x, d = 3) => Math.round(x * 10 ** d) / 10 ** d;
// Springs: Figma stores a preset + bounce (0–1) and no duration (the transition supplies it). Code pairs each preset
// with a duration token (P3-motion D1); Motion's `spring({ duration, bounce })` and the build's CSS `linear()` read the pair.
const SPRING_DURATION = { GENTLE: '{duration.slow}', QUICK: '{duration.base}', BOUNCY: '{duration.base}', SLOW: '{duration.deliberate}' };
const SPRING_REDUCED = { bounce: 0, duration: '{duration.instant}' };

function typeFor(path, kind) {
  if (kind !== 'n') return TYPE[kind];
  if (path.startsWith('typography/family/')) return 'fontFamily';
  if (path.startsWith('typography/weight/')) return 'fontWeight';
  return 'number';
}
function value(kind, path, raw, ext) {
  if (raw.startsWith('{') && !raw.startsWith('{"')) return ref(raw);
  if (raw.startsWith('EXPR:COMPOSE_COLOR:')) { const [base, op] = raw.slice('EXPR:COMPOSE_COLOR:'.length).split(','); ext.figma = { expression: 'COMPOSE_COLOR', base: ref(base), opacity: Number(op) }; return { base: ref(base), alpha: Number(op) / 100 }; }
  if (kind === 'c') return raw;
  if (kind === 'n') return Number(raw);
  if (kind === 'b') return raw === 'true';
  if (kind === 't') return Math.round(Number(raw) * 1000) + 'ms';
  if (kind === 'e') { const e = JSON.parse(raw); if (e.easingFunctionSpring) { ext.figma = { spring: e.type }; ext.isSpring = true; return { bounce: round(e.easingFunctionSpring.bounce, 3), duration: SPRING_DURATION[e.type] || SPRING_DURATION.GENTLE }; } const b = e.easingFunctionCubicBezier; return [b.x1, b.y1, b.x2, b.y2].map((x) => round(x)); }
  return raw;
}
for (const file of inputs) {
  const text = readFileSync(file, 'utf8');
  let col = null, modes = [], root = null, count = 0;
  const flush = () => { if (col) { writeFileSync(join(outDir, col.toLowerCase() + '.json'), JSON.stringify(root, null, 2) + '\n'); console.log(`${col}: ${count} tokens → ${outDir}/${col.toLowerCase()}.json`); } };
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    if (line.startsWith('#')) { flush(); const [name, m] = line.slice(1).split('|'); col = name; modes = m.split(','); root = { $schema: 'https://tr.designtokens.org/format/', $extensions: { kindling: { collection: col, modes } } }; count = 0; continue; }
    const parts = line.split('|'); const path = parts[0], kind = parts[1]; const vals = parts.slice(2, 2 + modes.length); const desc = parts[2 + modes.length];
    const segs = (col === 'Primitives' ? 'primitive/' + path : path).split('/'); let node = root; for (const s of segs.slice(0, -1)) { node[s] = node[s] || {}; node = node[s]; }
    const ext = {}; const perMode = {}; for (let i = 0; i < modes.length; i++) perMode[modes[i]] = value(kind, path, vals[i], ext);
    if (ext.isSpring) { delete ext.isSpring; for (const m of modes) if (Array.isArray(perMode[m])) perMode[m] = { ...SPRING_REDUCED }; }
    const token = { $type: typeof perMode[modes[0]] === 'object' && 'bounce' in perMode[modes[0]] ? 'spring' : typeFor(path, kind), $value: perMode[modes[0]] };
    if (desc) token.$description = desc;
    if (modes.length > 1) ext.modes = perMode;
    if (Object.keys(ext).length) token.$extensions = { kindling: ext };
    node[segs[segs.length - 1]] = token; count++;
  }
  flush();
}
