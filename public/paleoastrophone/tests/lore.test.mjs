// Integrity: every id referenced by lore and figures exists in the catalogue; every region key is an IAU abbreviation present in the catalogue.
import fs from 'node:fs';
import { LORE, BABYLON_REGIONS, HYPOTHESES } from '../src/data/lore.js';
import { FIGURES, MESOPOTAMIA } from '../src/data/figures.js';
const stars = JSON.parse(fs.readFileSync(new URL('../assets/stars.v2.json', import.meta.url)));
const ids = new Set(stars.map(r => r[0])), cons = new Set(stars.map(r => r[10]));
const missing = [];
for (const id of Object.keys(LORE)) if (!ids.has(id)) missing.push('LORE ' + id);
for (const k of Object.keys(BABYLON_REGIONS)) if (!cons.has(k)) missing.push('REGION ' + k);
for (const f of FIGURES) for (const c of f.chains) for (const id of c) if (!ids.has(id)) missing.push(`FIG ${f.key} ${id}`);
for (const f of MESOPOTAMIA) for (const id of f.vertices) if (!ids.has(id)) missing.push(`MESO ${f.key} ${id}`);
for (const [id, l] of Object.entries(LORE)) for (const h of (l.aurignacien?.hyp || [])) if (!HYPOTHESES[h]) missing.push(`HYP ${id} ${h}`);
const named = stars.filter(r => LORE[r[0]]).map(r => `${r[0]}=${r[5]}`);
console.log('lore stars:', named.join(', '));
console.log(missing.length ? 'FAIL ' + missing.join(' | ') : 'PASS');
process.exit(missing.length ? 1 : 0);
