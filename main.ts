import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';

const text = `Deploying on Friday is inviting production to spend the weekend with you; it arrives at 2 a.m. with a pager and an outage as a plus-one.`;

for (const target of ['/output/entry.txt', './entry.txt']) {
  try {
    if (target.startsWith('/output')) mkdirSync('/output', { recursive: true });
    writeFileSync(target, text + '\n');
    try { chmodSync(target, 0o644); } catch {}
  } catch {}
}
console.log(text);
