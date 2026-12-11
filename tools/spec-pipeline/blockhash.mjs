import fs from 'node:fs';
const H=(s)=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%1679616;return h.toString(36).padStart(4,"0")};
for (const n of process.argv.slice(2)) { const t=fs.readFileSync(new URL(`./blocks/${n}.yaml`, import.meta.url),'utf8').replace(/\n$/,''); const lines=t.split('\n'); console.log(n+' '+lines.length+' '+lines.map(H).join('')); }
