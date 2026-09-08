// node checksum.mjs <file> — same checksum as read-variables.js, to verify a chunk before converting.
import { readFileSync } from 'node:fs';
const s = readFileSync(process.argv[2], 'utf8'); let r = 0; for (let i = 0; i < s.length; i++) r = (r + s.charCodeAt(i) * (i % 7 + 1)) % 1000000007;
console.log(JSON.stringify({ len: s.length, sum: r }));
