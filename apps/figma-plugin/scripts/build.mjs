// Bundles src/code.ts into one dist/code.js (Figma loads a single file) and copies the UI next to it.
import { mkdirSync, copyFileSync } from 'node:fs';
const out = await Bun.build({ entrypoints: ['src/code.ts'], outdir: 'dist', target: 'browser', format: 'iife', minify: false });
if (!out.success) { for (const l of out.logs) console.error(l); process.exit(1); }
mkdirSync('dist', { recursive: true });
copyFileSync('src/ui.html', 'dist/ui.html');
console.log('built dist/code.js and dist/ui.html');
