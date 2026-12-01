// Orchestra smoke test (v3.0). Usage: node tests/sound.smoke.mjs <html> <outdir>
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [,, html, outdir] = process.argv; fs.mkdirSync(outdir, { recursive: true });
let ko = 0; const log = (id, ok, detail) => { if (!ok) ko++; console.log(`[${ok ? 'OK' : 'KO'}] ${id} — ${detail}`); };
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const page = await (await browser.newContext({ viewport: { width: 1360, height: 860 } })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('file://' + path.resolve(html)); await page.waitForFunction(() => document.body.dataset.ready === 'true'); await page.waitForTimeout(600);
await page.evaluate(() => { localStorage.clear(); window.PAP.togglePlay(false); });
// 1. master switch
await page.click('#soundBtn'); await page.waitForTimeout(300);
let d = await page.evaluate(() => window.PAP.orchestra.debug());
log('master on: AudioContext running', d.on && d.state === 'running', JSON.stringify(d));
// 2. Big Dipper from Chauvet at midnight (circumpolar → audible), sound on via the panel button
await page.evaluate(() => { window.PAP.setSite('chauvet'); window.PAP.togglePlay(false); window.PAP.setClock(0, 0); });
await page.click('#drawerToggle').catch(() => {});
await page.fill('#figSearch', 'Grande Ourse'); await page.waitForTimeout(150);
await page.click('#figList .soundBtn'); await page.waitForTimeout(2500);
d = await page.evaluate(() => window.PAP.orchestra.debug());
const uma = d.voices.find(v => v.id === 'fig-uma');
log('Grande Ourse: voice exists, above horizon, sequence plays', !!uma && uma.vis > .9 && uma.notes === 7 && uma.events > 0 && d.stats.triggers > 0, JSON.stringify(d));
let peak = 0; for (let i = 0; i < 30; i++) { await page.waitForTimeout(100); peak = Math.max(peak, await page.evaluate(() => window.PAP.orchestra.engine.level('pap-fig-uma'))); }
log('Grande Ourse: signal on its bus', peak > 1e-4, 'peak RMS ' + peak.toExponential(2));
// 3. editor opens, scale change changes notes
await page.click('#figList .soundEdBtn'); await page.waitForTimeout(150);
const n1 = await page.textContent('#figList .sedNotes');
await page.selectOption('#figList .soundEd select[aria-label=Gamme]', 'bohlenPierce'); await page.waitForTimeout(150);
const n2 = await page.textContent('#figList .sedNotes');
log('editor: scale change remaps the melody', n1 !== n2 && /Mélodie/.test(n2), `${n1} → ${n2}`);
await page.screenshot({ path: path.join(outdir, 'v3_01_orchestre_editeur.png') });
// 4. Orion: rises and sets → presence follows altitude; passages fire in fast time
await page.fill('#figSearch', 'Orion'); await page.waitForTimeout(150);
await page.click('#figList .soundBtn'); await page.waitForTimeout(200);
const seen = []; const p0 = (await page.evaluate(() => window.PAP.orchestra.debug())).stats.passages;
await page.evaluate(() => { window.PAP.setSpeed(5); window.PAP.togglePlay(true); }); // 12 h / s
for (let i = 0; i < 40; i++) { await page.waitForTimeout(100); const v = (await page.evaluate(() => window.PAP.orchestra.debug())).voices.find(x => x.id === 'fig-ori'); if (v) seen.push(v.vis); }
d = await page.evaluate(() => window.PAP.orchestra.debug());
log('Orion at 12 h/s: appears and disappears (presence spans 0 → 1)', Math.min(...seen) < .05 && Math.max(...seen) > .95, `min ${Math.min(...seen)} max ${Math.max(...seen)}`);
log('Orion at 12 h/s: rise / culmination / set passages fire', d.stats.passages - p0 >= 6, `passages ${d.stats.passages - p0}`);
// 5. very fast (3 days/s) and stroboscope: no error, strums
await page.evaluate(() => window.PAP.setSpeed(7)); await page.waitForTimeout(2000);
const d3 = await page.evaluate(() => window.PAP.orchestra.debug());
await page.evaluate(() => window.PAP.setSpeed(8)); await page.waitForTimeout(3200);
const d4 = await page.evaluate(() => window.PAP.orchestra.debug());
log('3 jours/s then strobo: engine alive, strums on jumps', d4.state === 'running' && d4.stats.strums > d3.stats.strums && (d3.stats.passages > d.stats.passages || d3.stats.strums > d.stats.strums), JSON.stringify({ p3: d3.stats, p4: d4.stats, active: d4.active }));
await page.evaluate(() => { window.PAP.togglePlay(false); window.PAP.setSpeed(3); });
// 6. drawing a constellation: sound switch in the creation bar, each star plays, layer keeps its sound
await page.evaluate(() => { window.PAP.setSite('none'); window.PAP.view(84, 0, 40); }); await page.waitForTimeout(300);
await page.click('#drawerClose').catch(() => {});
await page.click('#trace'); await page.waitForTimeout(150);
const bar = await page.evaluate(() => ({ pressed: document.getElementById('edSound').getAttribute('aria-pressed'), visible: !document.getElementById('editor').hidden }));
log('creation bar shows the sound switch, on by default when the orchestra is on', bar.visible && bar.pressed === 'true', JSON.stringify(bar));
for (const name of ['Betelgeuse', 'Bellatrix', 'Rigel']) { const p = await page.evaluate(n => window.PAP.screenXY(n), name); const box = await page.locator('#skyCanvas').boundingBox(); await page.mouse.click(box.x + p[0], box.y + p[1]); await page.waitForTimeout(250); }
await page.screenshot({ path: path.join(outdir, 'v3_02_tracer_avec_son.png') });
await page.click('#finish'); await page.waitForTimeout(300);
const mine = await page.evaluate(() => { const l = window.PAP.formations.layers.find(x => x.type === 'user'); return l ? { edges: l.edges.length, sound: l.sound, exported: window.PAP.formations.serialise().layers.find(x => x.id === l.id).sound } : null; });
log('new constellation keeps its sound settings and exports them in .paleo', !!mine && mine.edges === 2 && mine.sound.v === 2 && mine.sound.on !== false && mine.exported && mine.exported.v === 2, JSON.stringify(mine));
// 6b. melodies come from the drawing: deterministic, same drawing = same melody, reading changes it
const det = await page.evaluate(() => {
  const O = window.PAP.orchestra, F = window.PAP.formations, uma = F.layers.find(l => l.id === 'fig-uma');
  uma.sound.scale = null; // back to the orchestra scale
  const names = l => O.melody(l).seq.events.map(e => Math.round(e.midi * 100)).join(',');
  const a = names(uma), b = names(uma);
  const mine = F.layers.find(l => l.type === 'user'), clone = { ...mine, id: 'user-clone', sound: undefined };
  const sameDrawing = names(mine) === names(clone) && names(mine).length > 0;
  O.setReading('crayon'); const c = names(uma); O.setReading('trace');
  return { stable: a === b && a.length > 0, sameDrawing, readingChanges: c !== a, trace: a, crayon: c, mine: names(mine) };
});
log('melody: stable for a known figure, identical for the same drawing, changed by the reading', det.stable && det.sameDrawing && det.readingChanges, JSON.stringify(det));
// 6c. displayed figures play together without any switch; playheads are drawn
await page.evaluate(() => { window.PAP.setSite('chauvet'); window.PAP.togglePlay(false); window.PAP.setClock(30, 0); for (const l of window.PAP.formations.layers) if (l.sound) delete l.sound.on; window.PAP.formations.addEditorial('leo'); window.PAP.view(180, 45, 60); });
await page.waitForTimeout(1500);
const together = await page.evaluate(() => ({ voices: window.PAP.orchestra.debug().voices.map(v => v.id), heads: document.querySelectorAll('#overlay circle.playhead:not(.halo)').length }));
log('several displayed figures sound together, each with its playhead', together.voices.length >= 3 && together.heads >= 1, JSON.stringify(together));
await page.screenshot({ path: path.join(outdir, 'v3_3_orchestre_tetes.png') });
// 7. master off silences and frees the voices
await page.click('#soundBtn'); await page.waitForTimeout(300);
d = await page.evaluate(() => window.PAP.orchestra.debug());
log('master off: no voice left', !d.on && d.voices.length === 0, JSON.stringify(d));
// 8. a fresh page arms the orchestra on the first gesture
const page2 = await (await browser.newContext({ viewport: { width: 1000, height: 700 } })).newPage(); page2.on('pageerror', e => errors.push(e.message));
await page2.goto('file://' + path.resolve(html)); await page2.waitForFunction(() => document.body.dataset.ready === 'true'); await page2.waitForTimeout(400);
const before = await page2.evaluate(() => window.PAP.orchestra.master.on);
await page2.mouse.click(300, 300); await page2.waitForTimeout(600);
const after = await page2.evaluate(() => window.PAP.orchestra.debug());
log('first gesture arms the sound', !before && after.on && after.state === 'running', JSON.stringify({ before, on: after.on, state: after.state }));
log('no page error', errors.length === 0, errors.join(' | ') || 'none');
await browser.close(); process.exit(ko ? 1 : 0);
