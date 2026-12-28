#!/usr/bin/env node
// component-qa layer 4: real VoiceOver, in real Safari and real Google Chrome, driven by Guidepup. LOCAL ONLY: this needs
// a Mac with VoiceOver automation set up, so it never runs in CI (the CI-safe half is lib/sr-match.mjs, tested by
// verify-sr-match.mjs).
//
//   node apps/storybook/scripts/verify-sr.mjs <name> [--only=<scenario>,…] [--dry-run]
//
// Reads packages/core/src/<name>/<name>.sr.json. For each browser and scenario it serves the BUILT Storybook, opens the
// scenario's canvas-only iframe URL with `open -a` (the real browser: VoiceOver must read it, not Playwright's WebKit),
// starts VoiceOver, performs the scenario's steps, and at every `mark` checks what was spoken since the last one against
// the scenario's `must` (each entry the stated number of times, in order) and `mustNot`. Every log is written to
// packages/core/src/<name>/artifacts/sr-<browser>-<scenario>.txt.
//
// Exit codes (the agent reads these):
//   0  every check passed
//   1  a check failed, or VoiceOver / Guidepup errored mid-run: a finding
//   2  usage, no build, or a malformed scenario file
//   3  NOT RUN: not macOS, Guidepup missing, or VoiceOver automation not set up. Not a failure: report the layer `not run`.
//
// Set-up is the designer's, once: `npx @guidepup/setup` changes macOS permissions, so this script never runs it and never
// touches System Settings or TCC. VoiceOver speaks aloud and takes the screen while a scenario runs; it is stopped in
// `finally`, on Ctrl-C and on SIGTERM. The browser tabs this opens are left open (closing them would need another macOS
// automation permission).
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkSegment, validateScenarioFile } from './lib/sr-match.mjs';
import { serveStorybook, storybookStatic } from './lib/storybook-server.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const name = process.argv[2];
const dryRun = process.argv.includes('--dry-run');
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',');
if (!name || !/^[a-z][a-z0-9-]*$/.test(name)) { console.error('usage: verify-sr.mjs <component-folder-name> [--only=<scenario>,…] [--dry-run]'); process.exit(2); }
const componentDir = resolve(here, `../../../packages/core/src/${name}`);
const scenarioFile = resolve(componentDir, `${name}.sr.json`);
const outDir = resolve(componentDir, 'artifacts');
const notRun = (why) => { console.log(`NOT RUN (${why})`); process.exit(3); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

if (!existsSync(scenarioFile)) { console.error(`no scenario file: ${scenarioFile}`); process.exit(2); }
if (!existsSync(resolve(storybookStatic, 'index.json'))) { console.error('storybook-static/index.json is missing: run `bun run storybook:build` first'); process.exit(2); }
const file = JSON.parse(readFileSync(scenarioFile, 'utf8'));
const index = Object.values(JSON.parse(readFileSync(resolve(storybookStatic, 'index.json'), 'utf8')).entries);
const storyId = (short) => index.find((e) => e.type === 'story' && String(e.importPath).includes(`/${name}/${name}.stories`) && e.id.endsWith(`--${short}`))?.id;
const problems = validateScenarioFile(file, new Set(index.filter((e) => e.type === 'story' && String(e.importPath).includes(`/${name}/${name}.stories`)).map((e) => e.id.split('--').pop())));
if (problems.length) { console.error(`${name}.sr.json is malformed:\n- ${problems.join('\n- ')}`); process.exit(2); }
if (only) {
  const unknown = only.filter((id) => !file.scenarios.some((s) => s.id === id));
  if (unknown.length) { console.error(`--only names scenarios that do not exist: ${unknown.join(', ')}`); process.exit(2); }
  file.scenarios = file.scenarios.filter((s) => only.includes(s.id));
}
const browsers = file.browsers ?? ['Safari', 'Google Chrome'];
if (dryRun) {
  for (const b of browsers) for (const s of file.scenarios) console.log(`${b.padEnd(14)} ${s.id.padEnd(20)} ${storyId(s.story)}  ${s.steps.length} steps, ${Object.keys(s.checks).length} checks`);
  console.log('dry run: the scenario file is well formed and every story exists; VoiceOver was not started.');
  process.exit(0);
}

// ---- prerequisites: anything missing here is "not run", never a failure --------------------------------------------------
if (process.platform !== 'darwin') notRun('platform: VoiceOver needs macOS');
let voiceOver;
try { ({ voiceOver } = await import('@guidepup/guidepup')); } catch { notRun('guidepup not installed: bun install'); }
// detect() and default() only say that this OS has VoiceOver, so they are true on any Mac, set up or not. Guidepup has TWO
// one-time steps, both the designer's: `npx @guidepup/setup` (OS configuration; read here the way the setup itself reads it,
// a preference, read-only) and `npx @guidepup/setup install` (downloads the VoiceOver preference assets into the cache
// folder checked below; without them VoiceOver cannot be started: the first real run failed on exactly that). The
// permission the first one also grants through TCC is not read: that is not ours to touch, and a missing grant shows up as
// a VoiceOver error, which is a finding.
const assetsCache = resolve(process.env.GUIDEPUP_SCREEN_READERS_PATH ?? resolve(homedir(), 'Library', 'Caches', 'guidepup'));
let ready = false;
try {
  ready = voiceOver.detect() === true && voiceOver.default() === true
    && execFileSync('defaults', ['read', 'com.apple.VoiceOver4/default', 'SCREnableAppleScript'], { encoding: 'utf8' }).trim() === '1';
} catch { ready = false; }
if (!ready) notRun('guidepup not set up: the designer runs `npx @guidepup/setup` once; an agent never does (it changes macOS permissions)');
if (!existsSync(assetsCache)) notRun(`guidepup assets not installed (${assetsCache} does not exist): the designer runs \`npx @guidepup/setup install\` once`);

// On a locked screen VoiceOver starts but answers no command (every one ends in -1712), which would read as a finding.
const locked = () => { try { return /CGSSessionScreenIsLocked<\/key>\s*<true\/>/.test(execFileSync('ioreg', ['-n', 'Root', '-d1', '-a'], { encoding: 'utf8' })); } catch { return false; } };
if (locked()) notRun('the screen is locked: unlock the Mac and keep the display on while this runs');

// ---- the run ---------------------------------------------------------------------------------------------------------------
let running = false;
const stopVoiceOver = async () => { if (!running) return; running = false; try { await voiceOver.stop(); } catch { /* already stopped */ } };
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, async () => { await stopVoiceOver(); process.exit(130); });
process.on('exit', () => { if (running) try { execFileSync('osascript', ['-e', 'tell application "VoiceOver" to quit'], { stdio: 'ignore' }); } catch { /* best effort */ } });

/** VoiceOver starts on the browser's own toolbar, tab list or the closed web area. Walk to the web area (and step into it when asked), or say that the page was never read. */
const enterWebContent = async (step) => {
  await voiceOver.clearSpokenPhraseLog();
  const heard = [];
  for (let i = 0; i < 12; i++) {
    if (i) await voiceOver.next();
    const now = `${await voiceOver.lastSpokenPhrase()} ${await voiceOver.itemText()}`.trim();
    heard.push(now);
    if (/web content/i.test(now)) { await voiceOver.clearSpokenPhraseLog(); if (step) { await voiceOver.interact(); await sleep(800); } return; }
  }
  throw new Error(`VoiceOver never reached the page (this says nothing about the component); heard: ${heard.join(' / ')}`);
};
/**
 * Moves keyboard focus until `text` is spoken as a control (its role in the same utterance, so a label that merely names it does not count).
 * Nothing is pressed when it was already announced, because one Tab more would leave the page. Safari skips buttons unless Option is held. If no
 * key reaches it, VoiceOver steps into the page and the keys are tried once more. Returns where in the log the control was announced, so the next
 * mark hears only that.
 */
const CONTROL = /button|combo ?box|pop ?up|text field|edit text|text area|text entry area|\blink\b|\btab\b/i;
const tabTo = async (text) => {
  let start = 0;
  const tried = [];
  const keys = ['Tab', 'Shift+Tab', 'Tab', 'Alt+Tab', ...Array(4).fill('Alt+Shift+Tab')];
  for (const key of [null, ...keys, 'step in', ...keys]) {
    if (key) start = (await voiceOver.spokenPhraseLog()).length;
    if (key === 'step in') await voiceOver.interact();
    else if (key) await voiceOver.press(key);
    await sleep(2500);
    const since = (await voiceOver.spokenPhraseLog()).slice(start);
    tried.push(`[${key ?? 'already'}] ${since.join(' / ')}`);
    if (since.some((said) => CONTROL.test(said) && checkSegment([said], { must: [{ text, within: true }] }).ok)) {
      // Safari reads a button under the VoiceOver cursor without giving it keyboard focus, and then no key reaches it.
      await voiceOver.perform(voiceOver.keyboardCommands.moveKeyboardFocusToCursor);
      await sleep(800);
      return start;
    }
  }
  throw new Error(`Tab never reached "${text}"; ${tried.join(' ')}`);
};

mkdirSync(outDir, { recursive: true });
// Nobody touches the Mac during a run, so the display would dim and lock it half way. Held only while this process lives (-w), no setting changes.
spawn('caffeinate', ['-d', '-i', '-u', '-t', '1800', '-w', String(process.pid)], { stdio: 'ignore' }).on('error', () => {});
const server = await serveStorybook();
const results = [];
let notSetUpCause = null;
let lockedMidRun = false;
console.log('VoiceOver will speak aloud and take the screen while each scenario runs.');
try {
  for (const browser of browsers) {
    for (const s of file.scenarios) {
      const key = browser === 'Safari' ? 'safari' : 'chrome';
      const url = `${server.url}/iframe.html?viewMode=story&id=${storyId(s.story)}&globals=theme:light;device:desktop`;
      const lines = [`# ${name} · ${s.id} · ${browser}`, `# ${url}`, `# ${new Date().toISOString()} · VoiceOver ${voiceOver.version ?? ''}`.trim(), ''];
      const verdicts = [];
      try {
        execFileSync('open', ['-a', browser, url]);
        await sleep(3000);
        execFileSync('open', ['-a', browser]); // bring the browser to the front (a second plain open needs no extra macOS permission), so VoiceOver reads it, not the app that ran this
        await sleep(1500);
        // On macOS 27 VoiceOver can take about 11 s to answer its first AppleEvent; Guidepup's default is 5 s (guidepup issue 177).
        await voiceOver.start({ capture: true, timeout: 30000 });
        running = true;
        // Starting VoiceOver activates it, which takes the keyboard away from the browser: hand it back, then step into the page.
        execFileSync('open', ['-a', browser]);
        await sleep(2000);
        // A keyboard scenario tabs into the page, as a person does; stepping in with the VoiceOver cursor would already focus the first control.
        await enterWebContent(!s.steps.some((step) => 'tabTo' in step));
        let from = 0;
        for (const step of s.steps) {
          const [kind, arg] = Object.entries(step)[0];
          if (kind === 'press') await voiceOver.press(arg);
          else if (kind === 'type') await voiceOver.type(arg);
          else if (kind === 'act') await voiceOver.act();
          else if (kind === 'next') await voiceOver.next();
          else if (kind === 'interact') await voiceOver.interact();
          else if (kind === 'wait') await sleep(arg);
          else if (kind === 'tabTo') from = await tabTo(arg);
          else if (kind === 'mark') {
            const log = await voiceOver.spokenPhraseLog();
            const segment = log.slice(from);
            from = log.length;
            const verdict = checkSegment(segment, s.checks[arg]);
            verdicts.push({ mark: arg, ...verdict });
            lines.push(`## ${arg}: ${verdict.ok ? 'PASS' : 'FAIL'}`, ...segment.map((p) => `  said: ${p}`), ...verdict.problems.map((p) => `  PROBLEM: ${p}`), '');
          }
        }
        lines.push('## full log', ...(await voiceOver.spokenPhraseLog()).map((p) => `  ${p}`));
      } catch (error) {
        // Guidepup wraps every start failure in one message and keeps the cause: a missing set-up step is not a finding.
        const chain = []; for (let c = error?.cause; c; c = c.cause) chain.push(String(c.message ?? c).split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 3).join(' | '));
        if (chain.some((m) => /EPERM|operation not permitted/i.test(m)) && chain.some((m) => /Group Containers|VoiceOver/i.test(m))) {
          // macOS refused a write into VoiceOver's group container: the app running this command lacks the permission that
          // `npx @guidepup/setup` grants (to the app it was run from). Not a finding about the component, and not ours to grant.
          notSetUpCause = 'macOS blocked Guidepup from writing VoiceOver preferences (EPERM): the app running this command lacks the permission the Guidepup setup granted to the app it was run from. Run this command from that app (usually Terminal), or the designer grants this one';
        } else if (chain.some((m) => /\((-1743|-25211|1002)\)/.test(m))) {
          // -1743: not allowed to send Apple events (Automation). 1002 / -25211: not allowed to send keystrokes (Accessibility).
          notSetUpCause = `macOS blocked the app running this command from controlling VoiceOver or the keyboard (${chain.at(-1)}). Run it from the app the Guidepup setup was run from (usually Terminal), or the designer grants this one`;
        } else if (/Failed to mount Guidepup preferences|npx @guidepup\/setup/.test(String(error?.cause?.message ?? ''))) notSetUpCause = String(error.cause.message).split('\n')[0];
        verdicts.push({ mark: '(run)', ok: false, problems: [`VoiceOver or Guidepup errored: ${error?.message ?? error}${chain.length ? ` (cause: ${chain.join(' < ')})` : ''}`] });
        try { lines.push('## heard before the error', ...(await voiceOver.spokenPhraseLog()).map((p) => `  ${p}`)); } catch { /* VoiceOver is not up */ }
        lines.push(`## ERROR: ${[error?.message ?? error, ...chain].join(' < ')}`);
      } finally {
        await stopVoiceOver();
      }
      if (locked()) { lockedMidRun = true; lines.push('## NOT RUN: the screen locked during this scenario, so nothing above is a finding'); }
      writeFileSync(resolve(outDir, `sr-${key}-${s.id}.txt`), lines.join('\n') + '\n');
      const ok = verdicts.every((v) => v.ok);
      results.push({ browser, scenario: s.id, ok });
      console.log(`${ok ? 'PASS' : 'FAIL'}  ${browser.padEnd(14)} ${s.id.padEnd(20)} → artifacts/sr-${key}-${s.id}.txt`);
      for (const v of verdicts.filter((v) => !v.ok)) for (const p of v.problems) console.log(`        ${v.mark}: ${p}`);
      if (notSetUpCause || lockedMidRun) break;
    }
    if (notSetUpCause || lockedMidRun) break;
  }
} finally {
  await stopVoiceOver();
  await server.stop();
}
if (lockedMidRun) notRun('the screen locked part way through: unlock the Mac, keep the display on, and run it again');
if (notSetUpCause) notRun(notSetUpCause.startsWith('macOS blocked') ? `blocked by macOS permissions: ${notSetUpCause}` : `guidepup not set up: ${notSetUpCause}; the designer runs \`npx @guidepup/setup\` and \`npx @guidepup/setup install\` once`);
const failed = results.filter((r) => !r.ok);
console.log(`\nscreen reader: ${results.length - failed.length}/${results.length} scenarios passed (VoiceOver stopped)`);
process.exit(failed.length ? 1 : 0);
