// Bundles src/code.ts into one dist/code.js (Figma loads a single file) and writes the UI next to it,
// with the logo and bonfire script from src/brand inlined (Figma loads the UI as one HTML string).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const out = await Bun.build({ entrypoints: ['src/code.ts'], outdir: 'dist', target: 'browser', format: 'iife', minify: false });
if (!out.success) { for (const l of out.logs) console.error(l); process.exit(1); }
mkdirSync('dist', { recursive: true });
const ui = readFileSync('src/ui.html', 'utf8').replace(/<!-- @brand ([\w-]+) -->/g, (_, name) => readFileSync(`src/brand/${name}.svg`, 'utf8').trim())
  .replace(/<!-- @script ([\w-]+) -->/g, (_, name) => `<script>\n${readFileSync(`src/brand/${name}.js`, 'utf8')}</script>`);
writeFileSync('dist/ui.html', ui);
console.log('built dist/code.js and dist/ui.html');
