// Serves the built Storybook for a script that needs a URL (verify-sr.mjs, verify-visual.mjs). Uses the repo's own
// http-server, on a free port, and always stops it.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import net from 'node:net';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const storybookStatic = resolve(here, '../../storybook-static');

const freePort = () =>
  new Promise((ok, no) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => ok(port)); });
    s.on('error', no);
  });

/** `{ url, stop }`. Throws a plain error when there is no build to serve. */
export async function serveStorybook() {
  if (process.env.STORYBOOK_URL) return { url: process.env.STORYBOOK_URL, stop: async () => {} };
  if (!existsSync(resolve(storybookStatic, 'index.json'))) throw new Error('storybook-static/index.json is missing: run `bun run storybook:build` first');
  const port = await freePort();
  const bin = resolve(here, '../../node_modules/.bin/http-server');
  const child = spawn(bin, [storybookStatic, '-p', String(port), '-s', '-a', '127.0.0.1'], { stdio: 'ignore' });
  const url = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(`${url}/index.json`)).ok) break; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 100));
  }
  return { url, stop: async () => { child.kill('SIGTERM'); } };
}
