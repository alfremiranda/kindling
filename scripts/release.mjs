#!/usr/bin/env node
// Publishes the packages, or packs them for a check.
//   node scripts/release.mjs                  → changeset publish (release.yml, after the build)
//   node scripts/release.mjs --pack <folder>  → the same tarballs in <folder>, nothing leaves the machine
// `changeset publish` uses `npm publish`, and npm does not understand the `workspace:` ranges that Bun links the
// packages with: published as they are, no package could be installed. They are written as real ranges for the
// length of the command and put back afterwards.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const at = process.argv.indexOf('--pack');
const packTo = at === -1 ? null : process.argv[at + 1];
if (at !== -1 && !packTo) { console.error('usage: release.mjs [--pack <folder>]'); process.exit(2); }

const packages = readdirSync(resolve(root, 'packages'))
  .map((name) => resolve(root, 'packages', name, 'package.json'))
  .filter((file) => existsSync(file))
  .map((file) => { const text = readFileSync(file, 'utf8'); return { file, text, json: JSON.parse(text) }; });
const versions = new Map(packages.map((p) => [p.json.name, p.json.version]));

/** `workspace:*` and `workspace:^` become ^version, `workspace:~` ~version; an explicit range loses its prefix. */
const range = (name, spec) => {
  const version = versions.get(name);
  if (!version) throw new Error(`${name} is a workspace range, but it is not one of the published packages`);
  const wanted = spec.slice('workspace:'.length);
  return wanted === '*' || wanted === '^' ? `^${version}` : wanted === '~' ? `~${version}` : wanted;
};

const run = (command, args, cwd = root) => spawnSync(command, args, { cwd, stdio: 'inherit' }).status ?? 1;

let status = 0;
const restore = () => { for (const p of packages) writeFileSync(p.file, p.text); };
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => { restore(); process.exit(130); });
try {
  for (const p of packages) {
    // devDependencies are not installed with the package, but a `workspace:` range left there still confuses tools that read them.
    for (const field of ['dependencies', 'peerDependencies', 'optionalDependencies', 'devDependencies']) {
      for (const [name, spec] of Object.entries(p.json[field] ?? {})) {
        if (spec.startsWith('workspace:')) p.json[field][name] = range(name, spec);
      }
    }
    writeFileSync(p.file, `${JSON.stringify(p.json, null, 2)}\n`);
  }
  if (packTo) {
    const folder = resolve(packTo);
    mkdirSync(folder, { recursive: true });
    for (const p of packages) if (!p.json.private) status ||= run('npm', ['pack', '--silent', '--pack-destination', folder], dirname(p.file));
  } else {
    status = run(resolve(root, 'node_modules', '.bin', 'changeset'), ['publish']);
  }
} finally {
  restore();
}
process.exit(status);
