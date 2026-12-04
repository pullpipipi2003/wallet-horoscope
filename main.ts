import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const entry = 'Next week brings abundance: your forgotten token becomes rent money Tuesday, a screenshot Wednesday, and cheaper than gas Sunday.';
writeFileSync(`${out}/entry.txt`, entry);
