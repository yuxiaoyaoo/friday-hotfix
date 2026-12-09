import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

const entry = `fix: stop checkout charging every customer twice (it was charging every customer twice)`;

if (entry.length > 100) throw new Error(`entry is ${entry.length} characters, limit 100`);

mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync('/output/entry.txt', entry, { encoding: 'utf8', mode: 0o644 });
chmodSync('/output/entry.txt', 0o644);

console.log(entry);
