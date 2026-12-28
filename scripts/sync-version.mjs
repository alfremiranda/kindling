#!/usr/bin/env node
// Runs after `changeset version` (package.json "version"): KINDLING_CORE_VERSION follows packages/core/package.json.
import { readFileSync, writeFileSync } from 'node:fs';

const at = (path) => new URL(`../${path}`, import.meta.url);
const { version } = JSON.parse(readFileSync(at('packages/core/package.json'), 'utf8'));
const file = at('packages/core/src/index.ts');
const source = readFileSync(file, 'utf8');
const next = source.replace(/(KINDLING_CORE_VERSION = ')[^']*(')/, `$1${version}$2`);
if (!next.includes(`KINDLING_CORE_VERSION = '${version}'`)) throw new Error('KINDLING_CORE_VERSION not found in packages/core/src/index.ts');
writeFileSync(file, next);
