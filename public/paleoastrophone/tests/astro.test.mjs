// Oracle test: JS astro core vs pyerfa/NumPy results (audit/calculs/fixtures_oracles.json).
import fs from 'node:fs';
import { equatorPole, precessionMatrix, obliquity, applyMatrix } from '../src/astro/precession.js';
import { propagateStar, radecDeg } from '../src/astro/propagate.js';

const fix = JSON.parse(fs.readFileSync(new URL('../../out/fixtures_oracles.json', import.meta.url)));
const stars = JSON.parse(fs.readFileSync(new URL('../assets/stars.v2.json', import.meta.url)));
const byName = new Map(stars.map(r => [r[5], r]));
const sep = (a, b) => 2 * Math.asin(Math.min(1, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 2)) * 180 / Math.PI;
const unit = (ra, dec) => { const a = ra * Math.PI / 180, d = dec * Math.PI / 180; return [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)]; };
const YEARS = { 'J2000': 2000, '2026 (aujourd hui)': 2026.85, '8 ka cal BP': -6050, '8000 BCE (lecture alternative)': -7999, '17 ka cal BP': -15050, '24 ka cal BP': -22050, '36 ka cal BP': -34050, '36000 BCE (lecture alternative)': -35999 };
let worstPole = 0, worstObl = 0, worstStar = 0, worstDate = 0, worstV = 0, n = 0;
for (const [label, year] of Object.entries(YEARS)) {
  const pole = equatorPole(year);
  worstPole = Math.max(worstPole, sep(pole, fix.pole_of_date_in_J2000[label]) * 3600);
  worstObl = Math.max(worstObl, Math.abs(obliquity(year) - fix.obliquity_deg[label]) * 3600);
  const rp = precessionMatrix(year);
  for (const [name, rec] of Object.entries(fix.stars)) {
    const row = byName.get(name); if (!row) { console.log('missing', name); continue; }
    const p = propagateStar(row, year);
    const o = rec.epochs[label];
    worstStar = Math.max(worstStar, sep(p.dir, unit(...o.J2000_frame_radec)) * 3600);
    worstDate = Math.max(worstDate, sep(applyMatrix(rp, p.dir), unit(...o.of_date_radec)) * 3600);
    worstV = Math.max(worstV, Math.abs(p.V - o.V_model));
    n++;
  }
}
console.log(JSON.stringify({ comparisons: n, worst_pole_arcsec: +worstPole.toFixed(4), worst_obliquity_arcsec: +worstObl.toFixed(4), worst_star_J2000_arcsec: +worstStar.toFixed(3), worst_star_of_date_arcsec: +worstDate.toFixed(3), worst_dV_mag: +worstV.toFixed(4) }));
const ok = worstPole < 0.01 && worstObl < 0.01 && worstStar < 2 && worstDate < 2 && worstV < 0.01;
console.log(ok ? 'PASS' : 'FAIL');
process.exit(ok ? 0 : 1);
