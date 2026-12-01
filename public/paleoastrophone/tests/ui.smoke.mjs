// Smoke + visual test for the v2 standalone HTML. Usage: node tests/ui.smoke.mjs <html> <outdir> [canvas2d]
import { chromium, devices } from 'playwright';
import fs from 'node:fs'; import path from 'node:path';
const [,, html, outdir, mode] = process.argv;
fs.mkdirSync(outdir, { recursive: true });
const url = 'file://' + path.resolve(html) + (mode === 'canvas2d' ? '#canvas-2d' : '');
const results = []; const log = (id, ok, detail) => { results.push({ id, ok, detail }); console.log(`[${ok === true ? 'OK' : ok === false ? 'KO' : 'INFO'}] ${id} — ${detail}`); };
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(url);
await page.waitForFunction(() => document.body.dataset.ready === 'true', null, { timeout: 30000 });
await page.waitForTimeout(700);
await page.evaluate(() => localStorage.clear());
const opening = await page.evaluate(() => ({ observer: document.body.dataset.observer, site: window.PAP.obs.site, playing: window.PAP.obs.playing, timeBar: !document.getElementById('timeBar').hidden }));
await page.screenshot({ path: path.join(outdir, 'v2_00_opening_ground.png') });
log('first opening is on the ground (Chauvet), clock running', opening.observer === 'true' && opening.site === 'chauvet' && opening.playing && opening.timeBar, JSON.stringify(opening));
// sunrise check: dusk → after ~14 h of scenario time the Sun is up
const sun0 = await page.evaluate(() => window.PAP.obs.sunAlt);
await page.evaluate(() => { window.PAP.togglePlay(false); window.PAP.setSpeed(6); window.PAP.setClock(0, -360); window.PAP.togglePlay(true); }); // 1 jour / s from 18 h
const samples = []; for (let i = 0; i < 16; i++) { await page.waitForTimeout(90); samples.push(Math.round(await page.evaluate(() => window.PAP.obs.sunAlt))); }
await page.evaluate(() => window.PAP.togglePlay(false));
log('1 jour / s: within ~1.5 s the sky goes through dark night and daylight (Sun rises)', Math.min(...samples) < -18 && Math.max(...samples) > 0, JSON.stringify({ sun0: Math.round(sun0), samples }));
await page.evaluate(() => window.PAP.view(120, 10, 100)); await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outdir, 'v2_00b_after_sunrise.png') });
await page.selectOption('#site', 'none'); await page.waitForTimeout(400);
await page.evaluate(() => window.PAP.view(266.4051, -28.9362, 73)); await page.waitForTimeout(300);
log('load', errors.length === 0, `engine ${await page.textContent('#engine')} · errors: ${errors.join(' | ') || 'none'}`);
await page.screenshot({ path: path.join(outdir, 'v2_01_open.png') });
const box = await page.locator('#skyCanvas').boundingBox(); const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
// Sirius: select & measure sprite
await page.selectOption('#target', '101.287,-16.716,44'); await page.waitForTimeout(300);
await page.mouse.click(cx, cy); await page.waitForTimeout(300);
log('select Sirius', (await page.textContent('#selName')).startsWith('Sirius'), `${await page.textContent('#selName')} · ${await page.textContent('#selMeta')} · loupe ${await page.getAttribute('#loupe', 'data-open')}/${await page.getAttribute('#loupe', 'data-pinned')}`);
await page.screenshot({ path: path.join(outdir, 'v2_02_sirius.png') });
// weighted pick: 20 px from Sirius must still select Sirius
await page.mouse.click(cx + 20, cy); await page.waitForTimeout(200);
log('pick 20px off Sirius (mouse r=10 → nothing or Sirius)', !(await page.textContent('#selName')).match(/^HIP|^HYG/), await page.textContent('#selName'));
// Orion figure
await page.selectOption('#target', '84,0,52'); await page.waitForTimeout(300);
await page.evaluate(() => { [...document.querySelectorAll('#figList .layerRow')].find(r => r.textContent.includes('Orion')).querySelector('.eye').click(); });
await page.waitForTimeout(400);
const paths = await page.evaluate(() => document.querySelectorAll('#overlay .layer .edge').length);
log('Orion layer', paths === 1, `${paths} edge path(s) · count ${await page.textContent('#layerCount')}`);
await page.screenshot({ path: path.join(outdir, 'v2_03_orion_realiste.png') });
await page.click('#schema'); await page.waitForTimeout(300); await page.screenshot({ path: path.join(outdir, 'v2_04_orion_schema.png') });
await page.click('#photo'); await page.waitForTimeout(200);
// drawing by two clicks
await page.click('#trace'); await page.waitForTimeout(200);
const at = async name => { const p = await page.evaluate(n => window.PAP.screenXY(n), name); return [box.x + p[0], box.y + p[1]]; };
await page.mouse.click(...await at('Betelgeuse')); await page.waitForTimeout(200); const s1 = await page.textContent('#editorStep');
await page.mouse.click(...await at('Bellatrix')); await page.waitForTimeout(200); const s2 = await page.textContent('#editorStep');
const rg = await at('Rigel'); await page.mouse.move(rg[0] + 6, rg[1] + 4); await page.waitForTimeout(200);
await page.screenshot({ path: path.join(outdir, 'v2_05_drawing.png') });
await page.mouse.click(rg[0] + 6, rg[1] + 4); await page.waitForTimeout(200); const s3 = await page.textContent('#editorStep');
await page.click('#undo'); await page.waitForTimeout(150); const s4 = await page.textContent('#editorStep');
await page.fill('#editorName', 'Essai'); await page.click('#finish'); await page.waitForTimeout(200);
const users = await page.locator('#userList .layerRow').count();
log('manual trace', users === 1, `${s1} | ${s2} | ${s3} | ${s4} | user layers ${users} · ${await page.textContent('#status')}`);
// export
const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#exportPaleo')]);
const file = path.join(outdir, 'export.paleo'); await dl.saveAs(file);
const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
log('export .paleo', doc.schemaVersion === '0.2' && doc.layers.length === 2, `layers ${doc.layers.map(l => l.title + ':' + l.edges.length).join(', ')}`);
// reload restores
await page.reload(); await page.waitForFunction(() => document.body.dataset.ready === 'true'); await page.waitForTimeout(500);
log('autosave restore', (await page.locator('#userList .layerRow').count()) === 1 && (await page.textContent('#layerCount')).startsWith('2'), await page.textContent('#layerCount'));
// scene 36 ka
await page.selectOption('#scene', '36ka'); await page.waitForTimeout(800);
await page.selectOption('#target', '84,0,52'); await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outdir, 'v2_06_orion_36ka.png') });
const cap = await page.textContent('#figCaption');
log('scene 36 ka', cap.includes('36 ka') && cap.includes('rétrospective'), cap + ' · ' + await page.textContent('#sceneNote'));
// Alpha Cen at 36 ka in J2000 frame: check modelled V and position against oracle (259.80059, -57.12419, V 1.322)
await page.check('input[name=frame][value=j2000]'); await page.waitForTimeout(600);
const ac = await page.evaluate(() => { const o = window.PAP.objects.find(o => o.name === 'Rigil Kentaurus'); const n = Math.hypot(...o.dir); return { ra: (Math.atan2(o.dir[1], o.dir[0]) * 180 / Math.PI + 360) % 360, dec: Math.asin(o.dir[2] / n) * 180 / Math.PI, V: o.V }; });
log('α Cen 36 ka vs oracle', Math.abs(ac.ra - 259.80059) < 1e-3 && Math.abs(ac.dec + 57.12419) < 1e-3 && Math.abs(ac.V - 1.322) < 0.005, JSON.stringify(ac));
await page.check('input[name=frame][value=date]'); await page.waitForTimeout(400);
await page.selectOption('#target', '37.95,89.26,40'); await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outdir, 'v2_07_pole_36ka.png') });
await page.selectOption('#scene', 'now'); await page.waitForTimeout(600);
// ---- cultures / lore ----
await page.selectOption('#scene', 'babylon'); await page.waitForTimeout(700);
await page.selectOption('#target', '101.287,-16.716,44'); await page.waitForTimeout(300);
await page.mouse.click(...await at('Sirius')); await page.waitForTimeout(300);
const bName = await page.textContent('#selName'), bLore = await page.textContent('#loreBox');
log('babylon reading of Sirius', bName === 'MUL.KAK.SI.SÁ' && bLore.includes('Šukūdu') && (await page.inputValue('#culture')) === 'babylon', `${bName} · ${bLore.slice(0, 120)}`);
await page.evaluate(() => { [...document.querySelectorAll('#figList .layerRow')].find(r => r.textContent.includes('MUL.MUL')).querySelector('.eye').click(); });
await page.selectOption('#target', '56.75,24.12,20'); await page.waitForTimeout(400);
const lbl = await page.evaluate(() => [...document.querySelectorAll('#overlay .figLabel text')].map(t => t.textContent));
const emph = await page.evaluate(() => window.PAP.formations.members().size);
log('MUL.MUL textual figure (label, members emphasised)', lbl.includes('MUL.MUL') && emph >= 9, `labels ${lbl.join(',')} · members ${emph}`);
await page.screenshot({ path: path.join(outdir, 'v2_11_babylon_pleiades.png') });
await page.selectOption('#scene', 'sumer'); await page.waitForTimeout(600);
await page.selectOption('#target', '101.287,-16.716,44'); await page.waitForTimeout(300);
await page.mouse.click(...await at('Sirius')); await page.waitForTimeout(300);
log('sumer scene marks MUL.APIN as transposed', (await page.textContent('#loreBox')).includes('transposé'), (await page.textContent('#loreBox')).slice(0, 160));
await page.selectOption('#scene', '36ka'); await page.waitForTimeout(700);
await page.selectOption('#target', '84,0,52'); await page.waitForTimeout(300);
await page.mouse.click(...await at('Betelgeuse')); await page.waitForTimeout(300);
const aName = await page.textContent('#selName'); const hyps = await page.locator('#loreBox details.hyp').count(); const alts = await page.locator('#altSelect option').allTextContents();
log('aurignacien reading = ? with hypotheses and transposed alternatives', aName === '?' && hyps === 1 && alts.some(t => t.includes('Betelgeuse')) && alts.some(t => t.includes('MUL.APIN')), `${aName} · ${hyps} hypothèse(s) · ${alts.join(' | ')}`);
await page.screenshot({ path: path.join(outdir, 'v2_12_aurignacien_betelgeuse.png') });
await page.selectOption('#altSelect', 'culture:iau'); await page.waitForTimeout(200);
log('transposed reading shown on request', (await page.textContent('#loreBox')).includes('lecture transposée'), (await page.textContent('#loreBox')).slice(0, 120));
await page.selectOption('#culture', 'babylon'); await page.waitForTimeout(300);
log('culture independent from scene', (await page.textContent('#selName')) === 'MUL.SIPA.ZI.AN.NA' && (await page.textContent('#loreBox')).includes('région'), await page.textContent('#selName') + ' · ' + (await page.textContent('#loreBox')).slice(0, 100));
await page.selectOption('#scene', 'now'); await page.waitForTimeout(600);
// ---- observer mode (tranche 2) ----
await page.selectOption('#site', 'chauvet'); await page.waitForTimeout(600);
const auto = await page.evaluate(() => ({ playing: window.PAP.obs.playing, speed: window.PAP.SPEEDS[window.PAP.obs.speed].label, t: window.PAP.obs.tDays }));
log('observer: choosing a site starts the clock (10 min / s)', auto.playing && auto.speed === '10 min / s' && auto.t !== 0, JSON.stringify(auto));
await page.evaluate(() => { window.PAP.togglePlay(false); window.PAP.setClock(0, 0); }); await page.waitForTimeout(300);
const obs1 = await page.evaluate(() => ({ observer: document.body.dataset.observer, timeBar: !document.getElementById('timeBar').hidden, polaris: window.PAP.altitudeOf('Polaris'), sunAlt: window.PAP.obs.sunAlt, limit: window.PAP.FRAME.limitMag, clock: document.getElementById('clock').textContent, pos: document.getElementById('position').textContent }));
log('observer Chauvet: Polaris altitude ≈ latitude, midnight solstice is dark', obs1.observer === 'true' && obs1.timeBar && Math.abs(obs1.polaris - 44.39) < 1.2 && obs1.sunAlt < -60 && obs1.limit > 50, JSON.stringify(obs1));
// Polaris is pickable (above horizon), a star below the horizon is not drawn by the picker
await page.selectOption('#target', '37.95,89.26,40'); await page.waitForTimeout(300);
await page.mouse.click(cx, cy); await page.waitForTimeout(300);
const below = await page.evaluate(() => { const PAP = window.PAP; const cand = PAP.objects.map((o, i) => [o, i]).filter(([o]) => !o.planet && o.V < 2.5); for (const [o, i] of cand) { const alt = PAP.altitudeOf(o.name); if (alt < -10) return { name: o.name, alt, xy: PAP.screenXY(o.name) }; } return null; });
log('observer: Polaris selected; stars under the horizon have no screen position', (await page.textContent('#selName')).startsWith('Polaris') && below && below.xy === null, `${await page.textContent('#selName')} · hidden ${below && below.name} h ${below && below.alt.toFixed(0)}°`);
await page.evaluate(() => window.PAP.view(180, 25, 90)); await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outdir, 'v2_13_chauvet_sud_minuit.png') });
// cardinal marks and ground present
const marks = await page.evaluate(() => [...document.querySelectorAll('#overlay .cardinal')].map(t => t.textContent));
log('observer: cardinal marks drawn', marks.includes('S'), marks.join(','));
// Step nights at the same hour: the sidereal frame turns ~0.9856°/night; Sun altitude stays ≈ constant in winter near solstice
const a0 = await page.evaluate(() => ({ lst: window.PAP.obs.lst, clock: document.getElementById('clock').textContent }));
await page.click('#nextNight'); await page.waitForTimeout(200); await page.click('#nextNight'); await page.waitForTimeout(200);
const a2 = await page.evaluate(() => ({ lst: window.PAP.obs.lst, t: window.PAP.obs.tDays, clock: document.getElementById('clock').textContent }));
const dlst = ((a2.lst - a0.lst) % 360 + 360) % 360;
log('observer: next night keeps the hour (00 h 00), sidereal frame turns ≈ 2 × 1° (RA of the Sun near solstice: 0.9856°/cos ε)', a2.t === 2 && dlst > 1.8 && dlst < 2.2 && a0.clock.startsWith('00 h 00') && a2.clock.startsWith('00 h 00'), `ΔLST ${dlst.toFixed(3)}° · ${a0.clock} → ${a2.clock}`);
// Day: set 12:00 local mean solar time → Sun up, limit magnitude negative, no star drawn
await page.evaluate(() => { window.PAP.setDaylight(true); window.PAP.setClock(2, 720); }); await page.waitForTimeout(400);
const day = await page.evaluate(() => ({ sun: window.PAP.obs.sunAlt, limit: window.PAP.FRAME.limitMag, sirius: window.PAP.screenXY('Sirius'), clock: document.getElementById('clock').textContent }));
log('observer: noon → Sun above horizon, stars hidden', day.sun > 15 && day.limit < 0 && day.sirius === null && day.clock.startsWith('12 h 00'), JSON.stringify(day));
await page.screenshot({ path: path.join(outdir, 'v2_14_chauvet_midi.png') });
const nightNoon = await (async () => { await page.evaluate(() => window.PAP.setDaylight(false)); await page.waitForTimeout(300); return page.evaluate(() => ({ limit: window.PAP.FRAME.limitMag, sirius: window.PAP.screenXY('Sirius'), gauge: document.querySelector('#dayGauge .gText').textContent })); })();
log('night display by default: at noon stars stay visible, the gauge says « jour »', nightNoon.limit > 50 && nightNoon.gauge.includes('jour'), JSON.stringify(nightNoon));
await page.evaluate(() => window.PAP.setClock(182, 0)); await page.waitForTimeout(400); // summer-solstice midnight
const summer = await page.evaluate(() => ({ sun: window.PAP.obs.sunAlt, clock: document.getElementById('clock').textContent }));
log('observer: summer solstice midnight at 44° N is only astronomical twilight', summer.sun > -25 && summer.sun < -18, JSON.stringify(summer));
// play 1 night/s for ~1.2 s → tDays advances by whole nights
await page.evaluate(() => { window.PAP.setClock(0, 0); window.PAP.setSpeed(8); }); await page.click('#play'); await page.waitForTimeout(1300); await page.click('#play'); await page.waitForTimeout(100);
const played = await page.evaluate(() => window.PAP.obs.tDays);
log('observer: play at 1 night / s advances whole nights', played >= 1 && Number.isInteger(played), `tDays ${played}`);
// keypad transport: 4 = rewind+play, 8 = slower, 9 = normal, 2 = pause, 3 = stop & midnight
await page.focus('#skyCanvas');
await page.evaluate(() => window.PAP.setClock(5, 120));
await page.keyboard.press('Numpad9'); await page.keyboard.press('Numpad4'); await page.waitForTimeout(700); await page.keyboard.press('Numpad2'); await page.waitForTimeout(100);
const rw = await page.evaluate(() => ({ dir: window.PAP.obs.dir, t: window.PAP.obs.tDays, playing: window.PAP.obs.playing }));
await page.keyboard.press('Numpad7'); await page.keyboard.press('Numpad7'); await page.keyboard.press('Numpad7'); await page.keyboard.press('Numpad8'); await page.keyboard.press('Numpad8'); const s8 = await page.evaluate(() => window.PAP.obs.speed);
await page.keyboard.press('Numpad9'); const s9 = await page.evaluate(() => window.PAP.obs.speed);
await page.keyboard.press('Numpad3'); await page.waitForTimeout(100);
const st3 = await page.evaluate(() => ({ t: window.PAP.obs.tDays, playing: window.PAP.obs.playing, label: document.getElementById('speedLabel').textContent }));
log('keypad transport 4/2/8/9/3', rw.dir === -1 && rw.t < 5.0833 - 0.002 && !rw.playing && s8 === 3 && s9 === 2 && st3.t === 0 && !st3.playing, JSON.stringify({ rw, s8, s9, st3 }));
await page.keyboard.press('Numpad6'); await page.keyboard.press('Numpad0'); await page.waitForTimeout(500);
const site0 = await page.evaluate(() => window.PAP.obs.site); await page.evaluate(() => window.PAP.togglePlay(false));
log('keypad 0 cycles the site', site0 !== 'chauvet' && site0 !== 'none', site0);
await page.selectOption('#site', 'chauvet'); await page.waitForTimeout(400); await page.evaluate(() => { window.PAP.togglePlay(false); window.PAP.setSpeed(3); window.PAP.setClock(0, 0); });
// tracking: Grande Ourse at Chauvet, 1 jour / s for ~2 s → a long trail with both night and day points; strobo adds break dots
await page.evaluate(() => { window.PAP.setProjection('pano'); window.PAP.setClock(0, -240); window.PAP.startTrack('fig:uma', 'Grande Ourse'); window.PAP.setRate(86400); window.PAP.view(0, 40, 100); });
await page.waitForTimeout(2200); await page.evaluate(() => window.PAP.togglePlay(false));
const tr = await page.evaluate(() => window.PAP.tracks());
await page.screenshot({ path: path.join(outdir, 'v2_18_track_uma_pano.png') });
log('tracking Grande Ourse: trail recorded with night and day points', tr.length === 1 && tr[0].n > 200 && tr[0].night > 20 && tr[0].night < tr[0].n, JSON.stringify(tr));
await page.evaluate(() => { window.PAP.setSpeed(9); window.PAP.togglePlay(true); }); await page.waitForTimeout(1500); await page.evaluate(() => window.PAP.togglePlay(false));
await page.evaluate(() => window.PAP.setProjection('stereo')); await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outdir, 'v2_19_track_uma_fisheye.png') });
await page.evaluate(() => { window.PAP.setProjection('pano'); document.getElementById('trackStop').click(); window.PAP.setSpeed(3); window.PAP.setClock(0, 0); });
// Sulawesi: southern hemisphere, Crux high, Polaris under the horizon; 36 ka scene keeps working
await page.selectOption('#site', 'sulawesi'); await page.waitForTimeout(500);
await page.selectOption('#scene', '36ka'); await page.waitForTimeout(900);
const sul = await page.evaluate(() => ({ polaris: window.PAP.altitudeOf('Polaris'), acrux: window.PAP.altitudeOf('Acrux'), frame: window.PAP.scene.frame, j2000Disabled: document.querySelector('input[name=frame][value=j2000]').disabled, note: document.getElementById('siteNote').textContent }));
log('observer Sulawesi 36 ka: Polaris below horizon, J2000 frame disabled', sul.polaris < 0 && sul.frame === 'date' && sul.j2000Disabled, JSON.stringify(sul));
await page.evaluate(() => window.PAP.view(180, 40, 90)); await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outdir, 'v2_15_sulawesi_36ka.png') });
await page.selectOption('#scene', 'now'); await page.waitForTimeout(600);
// reload with a saved observer session looking at the galactic centre (dec −29): must come back above the horizon, ground visible when looking down
await page.evaluate(() => { const k = 'paleo-astro-phone.v2.session'; const s = JSON.parse(localStorage.getItem(k)); s.state.ra = 266; s.state.dec = -28.9; s.obs = { site: 'chauvet', tDays: 0, speed: 4 }; localStorage.setItem(k, JSON.stringify(s)); });
await page.reload(); await page.waitForFunction(() => document.body.dataset.ready === 'true'); await page.waitForTimeout(800);
const back = await page.evaluate(() => ({ dec: window.PAP.state.dec, site: window.PAP.obs.site, observer: document.body.dataset.observer }));
await page.evaluate(() => { window.PAP.togglePlay(false); window.PAP.view(180, -12, 90); }); await page.waitForTimeout(400);
const px = await page.evaluate(() => { const c = document.getElementById('skyCanvas'); const t = document.createElement('canvas'); t.width = t.height = 1; const g = t.getContext('2d'); g.drawImage(c, c.width / 2, c.height * 0.8, 1, 1, 0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data]; });
log('restored observer session starts above the horizon; ground is drawn (not black)', back.observer === 'true' && back.dec >= 5 && px[0] > 10 && px[0] < 90, JSON.stringify({ back, px }));
await page.screenshot({ path: path.join(outdir, 'v2_17_ground.png') });
await page.selectOption('#site', 'none'); await page.waitForTimeout(400);
log('back to sphere', (await page.evaluate(() => document.body.dataset.observer)) === 'false' && (await page.evaluate(() => window.PAP.FRAME.horizon)) === false, await page.textContent('#position'));
// mobile
await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(500);
await page.screenshot({ path: path.join(outdir, 'v2_08_mobile.png') });
const m = await page.evaluate(() => ({ hud: Math.round(document.querySelector('.hud').getBoundingClientRect().height), sky: Math.round(document.getElementById('sky').getBoundingClientRect().height), docW: document.documentElement.scrollWidth }));
log('mobile layout', m.docW <= 390 && m.hud / m.sky < 0.2, JSON.stringify(m));
await page.click('#drawerToggle'); await page.waitForTimeout(400); await page.screenshot({ path: path.join(outdir, 'v2_09_mobile_drawer.png') });
await page.selectOption('#site2', 'lascaux'); await page.click('#drawerClose'); await page.waitForTimeout(500); await page.evaluate(() => window.PAP.togglePlay(false));
await page.evaluate(() => window.PAP.view(180, 30, 80)); await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outdir, 'v2_16_mobile_lascaux.png') });
const mm = await page.evaluate(() => ({ docW: document.documentElement.scrollWidth, pad: !document.getElementById('pad').hidden, bar: document.getElementById('timeBar').getBoundingClientRect().width }));
log('mobile observer layout (pad + time bar, no overflow)', mm.docW <= 390 && mm.pad && mm.bar > 100, JSON.stringify(mm));
await page.selectOption('#site2', 'none'); await page.waitForTimeout(300);
await ctx.close();
// touch
const tctx = await browser.newContext({ ...devices['Pixel 7'], hasTouch: true, isMobile: true }); const tp = await tctx.newPage();
await tp.goto(url); await tp.waitForFunction(() => document.body.dataset.ready === 'true'); await tp.waitForTimeout(600);
await tp.evaluate(() => localStorage.clear()); await tp.selectOption('#site', 'none'); await tp.waitForTimeout(400);
const client = await tctx.newCDPSession(tp); const touch = (type, pts) => client.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p, i) => ({ x: p[0], y: p[1], id: i })) });
const tb = await tp.locator('#skyCanvas').boundingBox(); const tx = tb.x + tb.width / 2, ty = tb.y + tb.height / 2;
await tp.selectOption('#target', '101.287,-16.716,44'); await tp.waitForTimeout(300);
const tol = [];
for (const r of [0, 10, 20, 24, 30]) { await touch('touchStart', [[tx + r, ty]]); await touch('touchEnd', []); await tp.waitForTimeout(200); tol.push(`${r}px:${(await tp.textContent('#selName')).slice(0, 12)}`); }
log('touch tolerance around Sirius', tol.slice(0, 4).every(s => s.includes('Sirius')), tol.join(' '));
await touch('touchStart', [[tx - 40, ty], [tx + 40, ty]]); for (let i = 1; i <= 8; i++) await touch('touchMove', [[tx - 40 - i * 10, ty], [tx + 40 + i * 10, ty]]); await touch('touchEnd', []); await tp.waitForTimeout(200);
log('pinch', (await tp.textContent('#field')) !== '44°', 'field ' + await tp.textContent('#field'));
await tp.screenshot({ path: path.join(outdir, 'v2_10_touch.png') });
await tctx.close(); await browser.close();
fs.writeFileSync(path.join(outdir, 'results.json'), JSON.stringify({ errors, results }, null, 1));
console.log(results.every(r => r.ok !== false) ? 'ALL OK' : 'SOME KO');
