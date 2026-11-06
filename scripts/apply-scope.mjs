#!/usr/bin/env node
// Changes the npm scope the packages live under: `@ds/core` → `@<new>/core` (kindling.config.json `scope`, 03 N-package row, R0).
//
//   node scripts/apply-scope.mjs <new-scope>            dry run: lists every file and count it would change, writes nothing
//   node scripts/apply-scope.mjs <new-scope> --write    rewrites them and sets `scope` in kindling.config.json
//
// The scope is the npm organisation, without the @. It is NOT the prefix: element tags (<ds-button>), CSS variables (--ds-*),
// events and React names stay as they are.
//
// What it rewrites: every git-tracked text file that names a package of the old scope as `@<old>/…`, except history. What it
// leaves: CHANGELOG.md files, QA reports (*.qa.md) and the kickoff/ documents (a log records what was true when it was
// written), this script, the lockfile (bun.lock: run `bun install`), and generated output (run `bun run tokens:build`).
// After --write: bun install · bun run tokens:build · bun run typecheck · bun run test, add a Changeset, append the kickoff log.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const write = args.includes('--write');
const next = args.find((a) => !a.startsWith('--'));
const configPath = resolve(root, 'kindling.config.json');
const configText = readFileSync(configPath, 'utf8');
const config = JSON.parse(configText);
const current = config.scope ?? config.prefix;

if (!next || !/^[a-z0-9][a-z0-9-]*$/.test(next)) {
  console.error('usage: node scripts/apply-scope.mjs <new-scope> [--write]   (lowercase letters, digits and hyphens; no @)');
  process.exit(2);
}
if (next === current) {
  console.log(`The scope is already "${current}". Nothing to do.`);
  process.exit(0);
}

const skip = (file) => /(^|\/)CHANGELOG\.md$/.test(file) || /\.qa\.md$/.test(file) || file.startsWith('kickoff/') || file === 'scripts/apply-scope.mjs' || file === 'bun.lock' || file.startsWith('packages/tokens/dist/') || /\.(png|jpe?g|gif|webp|ico|woff2?|ttf|pdf|zip)$/.test(file);
const files = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean).filter((f) => !skip(f));
// `@ds/` only when it starts a package name: not preceded by a letter, digit or another @ (so an address or a longer scope is left alone).
const pattern = new RegExp(`(?<![A-Za-z0-9@._-])@${current}/(?=[a-z])`, 'g');

const changes = [];
for (const file of files) {
  let text;
  try {
    text = readFileSync(resolve(root, file), 'utf8');
  } catch {
    continue;
  }
  if (text.includes('\0')) continue;
  const count = (text.match(pattern) ?? []).length;
  if (count) changes.push({ file, count, text });
}

const total = changes.reduce((sum, c) => sum + c.count, 0);
console.log(`${write ? 'Rewriting' : 'Dry run:'} @${current}/… → @${next}/… in ${changes.length} files, ${total} occurrences.`);
for (const { file, count } of changes) console.log(`  ${String(count).padStart(3)}  ${file}`);

if (!write) {
  console.log(`\nNothing was written. Run again with --write to apply it, then: bun install · bun run tokens:build · bun run typecheck · bun run test.`);
  process.exit(0);
}

for (const { file, text } of changes) writeFileSync(resolve(root, file), text.replace(pattern, `@${next}/`));
const updated = config.scope === undefined ? configText.replace(/("prefix": "[^"]*",\n)/, `$1  "scope": "${next}",\n`) : configText.replace(/("scope": ")[^"]*(")/, `$1${next}$2`);
writeFileSync(configPath, updated);
console.log(`\nSet "scope": "${next}" in kindling.config.json. Next: bun install · bun run tokens:build · bun run typecheck · bun run test · add a Changeset · append the kickoff log.`);
