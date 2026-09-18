#!/usr/bin/env node
// Proves lines-to-dtcg.mjs's note-conflict guard fires in exactly the two directions it's meant
// to: silent on a clean round-trip (incoming Figma value matches what the note documents), loud
// (non-zero exit, token named on stderr) when a note's value has drifted from what Figma sends.
// Runs the real script as a subprocess against throwaway fixtures — not a reimplementation of its
// logic, so it can't pass by construction the way a unit test that imports its internals could.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const script = resolve(here, 'lines-to-dtcg.mjs');

const failures = [];
const fail = (msg) => failures.push(msg);

function run(tmp, linesText) {
  const linesFile = join(tmp, 'lines.txt');
  writeFileSync(linesFile, linesText);
  const res = spawnSync('node', [script, linesFile, '--out', tmp], { encoding: 'utf8', stdio: 'pipe' });
  return { code: res.status ?? 1, stdout: res.stdout ?? '', stderr: res.stderr ?? '' };
}

// A token with a note whose modes are {light: "#6a6f76", dark: "{primitive.color.gray.400}"} —
// the same shape as the real foreground/subtle exception this guard was written for.
const NOTED_EXISTING = {
  $schema: 'https://tr.designtokens.org/format/',
  $extensions: { kindling: { collection: 'Semantic', modes: ['light', 'dark'] } },
  color: {
    foreground: {
      subtle: {
        $type: 'color',
        $value: '#6a6f76',
        $extensions: {
          kindling: {
            modes: { light: '#6a6f76', dark: '{primitive.color.gray.400}' },
            note: 'deliberate F5b exception — see kickoff/CHANGELOG.md',
          },
        },
      },
    },
  },
};

// Primitives block shared by both fixtures below, so `{color/gray/400}`-style aliases resolve
// to `{primitive.color.gray.400}` exactly like the real sync input does (`ref()` only adds the
// `primitive.` prefix for paths it saw declared under a `#Primitives|` section).
const PRIMITIVES_LINES = '#Primitives|value\ncolor/gray/400|c|#9aa0a6\ncolor/gray/600|c|#6a6f76\n';

// --- Direction 1: clean round-trip. Incoming Figma line encodes the SAME modes the note
// documents (#6a6f76 / a gray.400 alias) — nothing has drifted, the guard must stay silent. ---
{
  const tmp = mkdtempSync(join(tmpdir(), 'note-guard-clean-'));
  writeFileSync(join(tmp, 'semantic.json'), JSON.stringify(NOTED_EXISTING, null, 2) + '\n');
  const lines = PRIMITIVES_LINES + '#Semantic|light,dark\ncolor/foreground/subtle|c|#6a6f76|{color/gray/400}\n';
  const res = run(tmp, lines);
  if (res.code !== 0) fail(`clean round-trip: expected exit 0, got ${res.code}\nstderr:\n${res.stderr}`);
  if (/carries a documented exception/.test(res.stderr)) fail(`clean round-trip: guard fired even though the incoming value matches the note:\n${res.stderr}`);
  const written = JSON.parse(readFileSync(join(tmp, 'semantic.json'), 'utf8'));
  if (written.color.foreground.subtle.$value !== '#6a6f76') fail('clean round-trip: unexpected $value after write');
  rmSync(tmp, { recursive: true, force: true });
}

// --- Direction 2: drift. Incoming Figma line encodes a DIFFERENT light value than the note
// documents (the old pre-fix alias, e.g.) — the guard must fail loudly and name the token. ---
{
  const tmp = mkdtempSync(join(tmpdir(), 'note-guard-drift-'));
  writeFileSync(join(tmp, 'semantic.json'), JSON.stringify(NOTED_EXISTING, null, 2) + '\n');
  const lines = PRIMITIVES_LINES + '#Semantic|light,dark\ncolor/foreground/subtle|c|{color/gray/600}|{color/gray/400}\n'; // light reverted to the pre-fix alias — the exact drift this guard exists to catch
  const res = run(tmp, lines);
  if (res.code === 0) fail(`drift: expected non-zero exit, got 0\nstdout:\n${res.stdout}`);
  if (!/color\/foreground\/subtle/.test(res.stderr)) fail(`drift: token path not named on stderr:\n${res.stderr}`);
  if (!/carries a documented exception/.test(res.stderr)) fail(`drift: expected message did not fire:\n${res.stderr}`);
  // Figma stays authoritative — the file must still be overwritten with the incoming value,
  // not silently preserve the note's old value. Only the exit code signals the drift.
  const written = JSON.parse(readFileSync(join(tmp, 'semantic.json'), 'utf8'));
  if (written.color.foreground.subtle.$value !== '{primitive.color.gray.600}') {
    fail(`drift: expected the write to still go through with Figma's incoming value, got ${JSON.stringify(written.color.foreground.subtle.$value)}`);
  }
  rmSync(tmp, { recursive: true, force: true });
}

// --- Sanity: a token with no note at all must never trip the guard, drift or not. ---
{
  const tmp = mkdtempSync(join(tmpdir(), 'note-guard-unnoted-'));
  const existing = { $schema: 'https://tr.designtokens.org/format/', $extensions: { kindling: { collection: 'Semantic', modes: ['light', 'dark'] } }, color: { foreground: { muted: { $type: 'color', $value: '{primitive.color.gray.700}', $extensions: { kindling: { modes: { light: '{primitive.color.gray.700}', dark: '{primitive.color.gray.300}' } } } } } } };
  writeFileSync(join(tmp, 'semantic.json'), JSON.stringify(existing, null, 2) + '\n');
  const lines = '#Semantic|light,dark\ncolor/foreground/muted|c|{primitive/color/gray/800}|{primitive/color/gray/200}\n'; // deliberately different, but unnoted
  const res = run(tmp, lines);
  if (res.code !== 0) fail(`unnoted token: expected exit 0 (nothing to guard), got ${res.code}\nstderr:\n${res.stderr}`);
  rmSync(tmp, { recursive: true, force: true });
}

for (const f of failures) console.error('✗ ' + f);
console.log(`note guard: ${failures.length} failures`);
if (failures.length) process.exit(1);
