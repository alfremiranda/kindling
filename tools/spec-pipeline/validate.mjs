// node validate.mjs <component> [<component> ...] — validates <name>.spec.json, <name>.ac.md front matter and every mini-log entry.
import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url));
const req = createRequire(root + 'node_modules/.bun/ajv@8.20.0/node_modules/ajv/package.json');
const Ajv = req('./dist/2020.js').default ?? req('./dist/2020.js');
const yaml = createRequire(root + 'package.json')('yaml');
const ajv = new Ajv({ allErrors: true, strict: false, validateFormats: false });
const sch = (n) => JSON.parse(readFileSync(root + `kickoff/schemas/${n}.schema.json`, 'utf8'));
const vSpec = ajv.compile(sch('component-spec'));
const vAc = ajv.compile(sch('acceptance-criteria'));
const vLog = ajv.compile(sch('mini-log'));
const vQa = existsSync(root + 'kickoff/schemas/qa-report.schema.json') ? ajv.compile(sch('qa-report')) : null;
let bad = 0;
const report = (what, ok, errs) => { if (!ok) bad++; console.log(ok ? 'ok     ' : 'INVALID', what, ok ? '' : JSON.stringify(errs?.slice(0, 4))); };
for (const name of process.argv.slice(2)) {
  const dir = root + `packages/core/src/${name}/`;
  report(name + ' spec', vSpec(JSON.parse(readFileSync(dir + `${name}.spec.json`, 'utf8'))), vSpec.errors);
  const ac = readFileSync(dir + `${name}.ac.md`, 'utf8');
  report(name + ' ac', vAc(yaml.parse(ac.split('---')[1])), vAc.errors);
  const cl = readFileSync(dir + 'CHANGELOG.md', 'utf8');
  let n = 0, badLogs = 0;
  for (const m of cl.matchAll(/<!--\s*(\{[\s\S]*?\})\s*-->/g)) { n++; const o = JSON.parse(m[1]); if (!vLog(o)) { badLogs++; console.log('  BAD log', o.id, JSON.stringify(vLog.errors.slice(0, 3))); } }
  report(`${name} mini-logs (${n})`, badLogs === 0, []);
  if (vQa && existsSync(dir + `${name}.qa.md`)) {
    const qa = readFileSync(dir + `${name}.qa.md`, 'utf8');
    if (!qa.startsWith('---')) { console.log('skipped', name + ' qa (no front matter: not run yet)'); continue; }
    report(name + ' qa', vQa(yaml.parse(qa.split('---')[1])), vQa.errors);
  }
}
process.exit(bad ? 1 : 0);
