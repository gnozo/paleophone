import * as THREE from './three.module.min.js';
import { Body, GeoVector, EquatorFromVector, Illumination } from './astronomy.mjs';
import { webgl } from './render/webgl.js';
import { canvas2d } from './render/canvas2d.js';
import { createOverlay } from './render/overlay.js';
import { enhanceAll, syncAll } from './ui/menu.js';
import { fromScreen, PLAN_MAX_FOV } from './render/projection.js';
import { createPicker } from './ui/picking.js';
import { createFormations } from './ui/formations.js';
import { propagateStar, unitVector, radecDeg } from './astro/propagate.js';
import { precessionMatrix, applyMatrix, obliquity, equatorPole } from './astro/precession.js';
import { SCENES } from './data/scenes.js';
import { CULTURES, HYPOTHESES, readingFor } from './data/lore.js';
import { FRAME } from './render/frame.js';
import { sunOfDate, horizonMatrix, altitude, seasonLabel, limitMagnitude } from './astro/observer.js';
import { SITES } from './data/sites.js';
import { createTracks } from './ui/tracks.js';
import { FIGURES, MESOPOTAMIA } from './data/figures.js';
import { createOrchestra, READINGS, SCALES as ARCHEO_SCALES, ensureSound } from './audio/orchestra.js';

const $ = id => document.getElementById(id);
const D = Math.PI / 180;
const { stars, texture, manifest } = window.SKY_DATA;
const CATALOG_VERSION = 'HYG v4.1 · stars.v2 (' + manifest.count + ' étoiles)';
const STORAGE_KEY = 'paleo-astro-phone.v2.session';

// equatorial (x toward equinox, z toward pole) -> Three.js scene (x, y up = pole, z = -y_eq)
const toThree = v => new THREE.Vector3(v[0], v[2], -v[1]);
// Sphere: (ra, dec) in the display frame. Observer: (az from North through East, alt); Three (x, y, z) = (E, U, −N).
const eqVector = (ra, dec) => new THREE.Vector3(Math.cos(dec * D) * Math.cos(ra * D), Math.sin(dec * D), -Math.cos(dec * D) * Math.sin(ra * D));
const azVector = (az, alt) => new THREE.Vector3(Math.sin(az * D) * Math.cos(alt * D), Math.sin(alt * D), -Math.cos(az * D) * Math.cos(alt * D));
const eqOf = v => [((Math.atan2(-v.z, v.x) / D) % 360 + 360) % 360, Math.asin(THREE.MathUtils.clamp(v.y, -1, 1)) / D];
const azOf = v => [((Math.atan2(v.x, -v.z) / D) % 360 + 360) % 360, Math.asin(THREE.MathUtils.clamp(v.y, -1, 1)) / D];
// Speed ladder (per real second). Continuous speeds turn the sky; "days" speeds jump by whole nights at the same hour.
// Continuous speeds: the sky turns, the Sun sets and rises (1 jour / s = a month of nights in 30 s, 3 jours / s = in 10 s).
// Last three: stroboscope at a fixed hour (the sky jumps one night at a time — to follow a figure through the seasons).
const SPEEDS = [{ label: 'temps réel', s: 1 }, { label: '1 min / s', s: 60 }, { label: '10 min / s', s: 600 }, { label: '1 h / s', s: 3600 }, { label: '3 h / s', s: 10800 }, { label: '12 h / s', s: 43200 }, { label: '1 jour / s', s: 86400 }, { label: '3 jours / s', s: 259200 }, { label: 'strobo · 1 nuit / s', days: 1 }, { label: 'strobo · 1 sem. / s', days: 7 }, { label: 'strobo · 1 mois / s', days: 30 }];
const SPEED_NORMAL = 2; // 10 min / s: a night in a bit more than a minute (1 h / s was too fast as a default — Cheikh, 12/11)
const PROJ_LABEL = { plan: 'vue droite', pano: 'panorama', stereo: 'fish-eye' }, PROJ_NEXT = { plan: 'pano', pano: 'stereo', stereo: 'plan' };
const RATE_MAX = 259200;  // 3 days per second (beyond, 60 fps rendering aliases the daily rotation)
const rateFromSlider = v => Math.abs(v) < 5 ? 0 : Math.sign(v) * Math.pow(10, (Math.abs(v) - 5) / 95 * Math.log10(RATE_MAX));
const sliderFromRate = r => r === 0 ? 0 : Math.sign(r) * (5 + 95 * Math.log10(Math.max(1, Math.abs(r))) / Math.log10(RATE_MAX));
function fmtRate(r) {
  const a = Math.abs(r), sg = r < 0 ? '◀ ' : '';
  if (a === 0) return 'arrêt';
  if (a < 60) return `${sg}× ${a.toFixed(a < 10 ? 1 : 0)}`;
  if (a < 3600) return `${sg}${(a / 60).toFixed(a < 600 ? 1 : 0)} min / s`;
  if (a < 86400) return `${sg}${(a / 3600).toFixed(a < 36000 ? 1 : 0)} h / s`;
  return `${sg}${(a / 86400).toFixed(1)} j / s`;
}
const SAVE_VERSION = 33;
const band = m => m <= 2 ? 0 : m <= 4 ? 1 : m <= 6 ? 2 : 3;
function tint(bv) {
  if (bv == null) return [.96, .97, 1];
  const t = THREE.MathUtils.clamp((bv + .25) / 2, 0, 1);
  return [Math.min(1, .83 + .34 * t), .91 + .06 * (1 - Math.abs(2 * t - 1)), 1 - .23 * t];
}

function start() {
  const now = new Date();
  const objects = stars.map(r => ({ id: r[0], name: r[5] || r[0], ra: r[1], dec: r[2], V0: r[3], V: r[3], bv: r[4], dist: r[6], rv: r[9], con: r[10] || '', row: r, band: band(r[3]), rgb: tint(r[4]), flags: {} }));
  const planetary = [[Body.Mercury, 'Mercure', [.94, .91, .86]], [Body.Venus, 'Vénus', [1, .96, .89]], [Body.Mars, 'Mars', [1, .69, .49]], [Body.Jupiter, 'Jupiter', [1, .91, .79]], [Body.Saturn, 'Saturne', [1, .91, .72]]]
    .map(([body, name, rgb]) => { const eq = EquatorFromVector(GeoVector(body, now, true)); return { id: 'planet:' + body, name, ra: 15 * eq.ra, dec: eq.dec, V0: Illumination(body, now).mag, V: Illumination(body, now).mag, rgb, band: 4, planet: true, flags: {} }; });
  objects.push(...planetary);
  const byId = new Map(objects.map((o, i) => [o.id, i]));
  const count = objects.length;

  const state = { ra: 266.4051, dec: -28.9362, fov: 73, realistic: true, bits: [1, 1, 1, 0], planets: false, milky: true, milkySchema: false, exposure: .6, ghost: true };
  const scene = { key: 'now', year: 'now', label: 'Aujourd’hui', convention: 'horloge de l’appareil · positions J2000', frame: 'date' };
  // Observer on the ground (tranche 2): site, scenario clock (local mean solar days since the winter-solstice midnight), speed.
  const obs = { site: 'none', lat: null, lon: null, tDays: 0, speed: SPEED_NORMAL, dir: 1, rate: 600, strobo: 0, playing: false, acc: 0, sunAlt: -90, lst: 0, proj: 'plan', daylight: false };
  const maxFov = () => (observer() ? obs.proj : (obs.proj === 'stereo' ? 'stereo' : 'plan')) === 'plan' ? PLAN_MAX_FOV : 104;
  let trk = null; // tracks (created once the DOM canvas exists)
  const observer = () => obs.lat != null;
  const viewVector = (a, b) => observer() ? azVector(a, b) : eqVector(a, b);

  const image = new Image();
  let engine;
  try { engine = location.hash === '#canvas-2d' ? canvas2d(count, image) : webgl(count, image); } catch (e) { console.warn('WebGL unavailable, using Canvas 2D', e); engine = canvas2d(count, image); }
  const { canvas, buffers } = engine;
  canvas.tabIndex = 0; canvas.id = 'skyCanvas';
  canvas.setAttribute('aria-label', 'Sphère céleste. Flèches : regarder ; + et − : zoomer ; Entrée : sélectionner au centre ; Échap : fermer.');
  $('sky').prepend(canvas);
  $('engine').textContent = engine.name;
  const camera = new THREE.PerspectiveCamera(state.fov, 1, .05, 30);
  buffers.ghost = new Float32Array(count * 3); // today's directions in the display frame (no proper motion), for the ghost shapes
  const overlay = createOverlay($('overlay'));
  let selected = -1, hoverCandidate = -1, pointer = null, loupePinned = false, scheduled = 0;

  // ---------- scene buffers ----------
  let sceneStamp = 0;
  function rebuildScene() {
    const t0 = performance.now(); sceneStamp++;
    queueMicrotask(() => { if (trk) for (const t of trk.tracks) { const b = trackBase(t.key); if (b) trk.setBase(t.key, b); } });
    const isNow = scene.year === 'now';
    const rp = isNow ? precessionMatrix(now.getFullYear() + now.getMonth() / 12) : precessionMatrix(scene.year);
    const useDate = scene.frame === 'date';
    for (let i = 0; i < count; i++) {
      const o = objects[i];
      let dir, V = o.V0, flags = {};
      if (o.planet) dir = unitVector(o.ra, o.dec);
      else if (isNow) dir = unitVector(o.ra, o.dec);
      else { const p = propagateStar(o.row, scene.year); dir = p.dir; V = p.V; flags = p.flags; }
      let g = unitVector(o.ra, o.dec);
      if (useDate) { dir = applyMatrix(rp, dir); g = applyMatrix(rp, g); }
      buffers.ghost[i * 3] = g[0]; buffers.ghost[i * 3 + 1] = g[2]; buffers.ghost[i * 3 + 2] = -g[1];
      o.V = V; o.flags = flags; o.band = o.planet ? 4 : band(V); o.dir = dir;
      buffers.positions[i * 3] = dir[0]; buffers.positions[i * 3 + 1] = dir[2]; buffers.positions[i * 3 + 2] = -dir[1];
      buffers.photometry[i * 2] = V; buffers.photometry[i * 2 + 1] = o.band;
      buffers.tint[i * 3] = o.rgb[0]; buffers.tint[i * 3 + 1] = o.rgb[1]; buffers.tint[i * 3 + 2] = o.rgb[2];
    }
    // diffuse sphere: texture is J2000; rotate it with the same matrix, expressed in Three coordinates
    const m = useDate ? rp : [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    const C = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1); // eq -> three
    const M = new THREE.Matrix4().set(m[0][0], m[0][1], m[0][2], 0, m[1][0], m[1][1], m[1][2], 0, m[2][0], m[2][1], m[2][2], 0, 0, 0, 0, 1);
    engine.setFrameRotation(new THREE.Matrix4().multiplyMatrices(C, new THREE.Matrix4().multiplyMatrices(M, C.clone().invert())));
    engine.commit(['position', 'photometry', 'tint']);
    const counts = [0, 0, 0, 0];
    for (const o of objects) if (!o.planet) counts[o.band]++;
    state.bandCounts = counts;
    updateEmphasis();
    console.log(`[scene] ${scene.label} built in ${(performance.now() - t0).toFixed(0)} ms`);
  }
  function updateEmphasis() {
    const set = formations ? formations.members() : new Set();
    buffers.emph.fill(0);
    for (const i of set) buffers.emph[i] = 1;
    engine.commit(['emph']);
  }

  // ---------- display frame (observer) ----------
  function sceneYear() { return scene.year === 'now' ? now.getFullYear() + now.getMonth() / 12 : scene.year; }
  function updateFrame() {
    if (!observer()) { FRAME.matrix.identity(); FRAME.horizon = false; FRAME.limitMag = 99; FRAME.proj = obs.proj === 'stereo' ? 'stereo' : 'plan'; state.sunAlt = -90; return; }
    FRAME.proj = obs.proj;
    const eps = obliquity(sceneYear());
    const sun = sunOfDate(obs.tDays, eps);
    const sunDir = unitVector(sun.ra, sun.dec);
    obs.lst = sun.lst; obs.sun = sun;
    obs.sunAlt = altitude(sunDir, obs.lat, sun.lst);
    state.sunAlt = obs.daylight ? obs.sunAlt : -90; // night display by default (Cheikh, 06/11): the gauge says day or night
    FRAME.matrix.copy(horizonMatrix(obs.lat, sun.lst));
    FRAME.horizon = true; FRAME.limitMag = obs.daylight ? limitMagnitude(obs.sunAlt) : 99;
    obs.sunVector = toThree(sunDir).applyMatrix4(FRAME.matrix);
  }
  // ---------- painting ----------
  function updateCamera() { camera.fov = state.fov; camera.lookAt(viewVector(state.ra, state.dec)); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); }
  function drawOverlay() {
    overlay.render({ camera, w: canvas.clientWidth, h: canvas.clientHeight, layers: formations.layers, positions: buffers.positions, photometry: buffers.photometry, realistic: state.realistic,
      marker: selected, anchor: formations.drawing ? formations.anchor : -1, candidate: hoverCandidate, pointer, drawing: formations.drawing, names: displayName,
      ghostPositions: scene.year !== 'now' && state.ghost ? buffers.ghost : null, playheads: orchestra.playheads(), horizon: observer(), sun: observer() ? { alt: obs.sunAlt, vector: obs.sunVector } : null });
  }
  function paint() {
    updateFrame();
    updateCamera();
    engine.paint(camera, state);
    drawOverlay();
    if (trk) trk.draw(camera, observer());
    $('position').textContent = observer() ? `Az ${state.ra.toFixed(0)}° · h ${state.dec.toFixed(1)}° · champ ${Math.round(state.fov)}°` : `AD ${(state.ra / 15).toFixed(2)} h · δ ${state.dec.toFixed(1)}° · champ ${Math.round(state.fov)}°`;
    if (observer()) renderClock();
    $('field').textContent = Math.round(state.fov) + '°';
    $('more').disabled = state.fov <= 4; $('less').disabled = state.fov >= maxFov();
    if (loupePinned && selected >= 0) drawLoupeAt(selected);
    else if (pointer && !formations.drawing && !loupePinned) hoverLoupe(pointer);
  }
  function requestDraw() { if (!scheduled) scheduled = requestAnimationFrame(() => { scheduled = 0; paint(); }); }
  let animating = false;
  // Slow breathing of the figure glow and the iridescent gradient: overlay only, the sky is not repainted.
  let lastTick = 0, loopRunning = false;
  function animate(ts = performance.now()) {
    if (!animating && !obs.playing && !orchestra.master.on) { lastTick = 0; loopRunning = false; return; }
    loopRunning = true;
    const dt = lastTick ? Math.min(0.25, (ts - lastTick) / 1000) : 0; lastTick = ts;
    if (obs.playing && observer()) { advanceTime(dt); paint(); }
    else if ((animating || orchestra.master.on) && formations.layers.some(l => l.visible && l.verts?.length)) { updateCamera(); drawOverlay(); }
    requestAnimationFrame(animate);
  }
  function advanceTime(dt) {
    const t0 = obs.tDays;
    if (obs.strobo) { obs.acc += obs.strobo * dt; const n = Math.floor(obs.acc); if (n) { obs.tDays += obs.dir * n; obs.acc -= n; recordTracks(t0, obs.tDays, true); } } // whole nights, same hour
    else { obs.tDays += obs.rate * dt / 86400; recordTracks(t0, obs.tDays, false); }
    syncTimeInputs();
  }
  // Long-exposure tracking: sample the tracked points between t0 and t1 (sub-steps of ~0.4° of rotation), flag night/day.
  function recordTracks(t0, t1, jump) {
    if (!trk || !trk.tracks.length || !observer()) return;
    const eps = obliquity(sceneYear());
    const sampleAt = (t, brk) => {
      const sun = sunOfDate(t, eps);
      const night = altitude(unitVector(sun.ra, sun.dec), obs.lat, sun.lst) < -12;
      trk.record(horizonMatrix(obs.lat, sun.lst), night, brk, t);
    };
    if (jump) { sampleAt(t1, true); return; }
    const n = Math.min(400, Math.max(1, Math.ceil(Math.abs(t1 - t0) * 361 / 0.4)));
    for (let i = 1; i <= n; i++) sampleAt(t0 + (t1 - t0) * i / n, false);
  }

  // ---------- cultural readings ----------
  const reading = i => readingFor(objects[i], scene.culture, scene);
  function displayName(i) {
    const o = objects[i]; if (o.planet) return o.name;
    const r = reading(i);
    if (r.kind === 'none') return scene.culture === 'aurignacien' ? '?' : o.name;
    return r.name;
  }
  // ---------- formations ----------
  const isEnabled = i => { const o = objects[i]; return o.planet ? state.planets && scene.year === 'now' : !!state.bits[o.band]; };
  let formations;
  // Orchestra (v3.0): each formation can be an Archéophone strate; the sky modulates it (see src/audio/orchestra.js).
  const gazeVec = new THREE.Vector3();
  const orchestra = createOrchestra({ getLayers: () => formations ? formations.layers : [], positions: buffers.positions, objects,
    getSky: () => ({ matrix: FRAME.matrix, observer: observer(), gaze: gazeVec.copy(viewVector(state.ra, state.dec)), tDays: observer() ? obs.tDays : 0, strobo: obs.playing && obs.strobo > 0, stamp: sceneStamp }),
    onState: m => renderOrchestra(m) });
  formations = createFormations({ orchestra, objects, byId, $, catalogVersion: CATALOG_VERSION, getScene: () => scene, nameOf: displayName, getView: () => ({ ra: state.ra, dec: state.dec, fov: state.fov }), notify,
    view: (ra, dec, fov) => lookAtJ2000(ra, dec, fov),
    onChange: reason => { updateEmphasis(); requestDraw(); renderOrchestra(orchestra.master); if (!reason.startsWith('draw-start')) autosave(); } });
  function renderOrchestra(m) {
    const n = orchestra.sounding();
    for (const [id, on, off] of [['soundBtn', '♪ Son', '♪ Son'], ['soundBtn2', '♪ Son : on', '♪ Son : off']]) { const b = $(id); b.setAttribute('aria-pressed', String(m.on)); b.textContent = m.on ? on : off; }
    $('orchCount').textContent = m.on ? `${n} formation${n > 1 ? 's' : ''} sonore${n > 1 ? 's' : ''}` : 'moteur Archéophone · son coupé';
    $('orchTempoValue').textContent = `${Math.round(m.tempo)} bpm`; $('orchVolumeValue').textContent = `${Math.round(m.volume * 100)} %`;
    $('orchRootValue').textContent = noteNameOf(m.root); $('orchReading').value = m.reading; $('orchScale').value = m.scale; $('orchFollow').checked = m.follow; $('orchRoot').value = m.root;
    if (m.on && !loopRunning) requestAnimationFrame(animate);
  }
  async function toggleSound(force) {
    const on = force ?? !orchestra.master.on;
    try { await orchestra.setOn(on); } catch (err) { notify('Son indisponible : ' + err.message); return; }
    soundWanted = on;
    if (on && !orchestra.sounding()) notify('Son activé. Affichez une figure (Calques → Figures) ou « Tracer » une constellation : chacune joue sa mélodie.');
    autosave();
  }
  $('soundBtn').addEventListener('click', () => toggleSound()); $('soundBtn2').addEventListener('click', () => toggleSound());
  $('soundAllOff').addEventListener('click', () => { for (const l of formations.layers) ensureSound(l).on = false; formations.renderPanel(); renderOrchestra(orchestra.master); autosave(); });
  $('soundAllOn').addEventListener('click', () => { for (const l of formations.layers) { const s = ensureSound(l); if (orchestra.master.follow) delete s.on; else if (l.visible) s.on = true; } if (!orchestra.master.on) toggleSound(true); formations.renderPanel(); renderOrchestra(orchestra.master); autosave(); });
  function noteNameOf(m) { const N = ['do', 'do♯', 'ré', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'la♭', 'la', 'si♭', 'si']; return `${N[((m % 12) + 12) % 12]}${Math.floor(m / 12) - 1}`; }
  for (const [k, t] of READINGS) { const o = document.createElement('option'); o.value = k; o.textContent = t; $('orchReading').append(o); }
  { const groups = new Map(); for (const [k, sc] of Object.entries(ARCHEO_SCALES)) { if (!groups.has(sc.group)) { const g = document.createElement('optgroup'); g.label = sc.group; groups.set(sc.group, g); $('orchScale').append(g); } const o = document.createElement('option'); o.value = k; o.textContent = sc.name; groups.get(sc.group).append(o); } }
  const orchChanged = () => { formations.renderPanel(); renderOrchestra(orchestra.master); autosave(); };
  $('orchReading').addEventListener('change', e => { orchestra.setReading(e.target.value); orchChanged(); });
  $('orchScale').addEventListener('change', e => { orchestra.setScale(e.target.value); orchChanged(); });
  $('orchRoot').addEventListener('input', e => { orchestra.setRoot(+e.target.value); renderOrchestra(orchestra.master); });
  $('orchRoot').addEventListener('change', () => orchChanged());
  $('orchFollow').addEventListener('change', e => { orchestra.setFollow(e.target.checked); orchChanged(); });
  // Browsers only start audio after a gesture: the orchestra arms itself on the first one, unless it was switched off.
  let soundWanted = true;
  const arm = e => {
    if (e.target.closest && e.target.closest('#soundBtn,#soundBtn2')) { removeArm(); return; }
    removeArm(); if (soundWanted && !orchestra.master.on) toggleSound(true);
  };
  const removeArm = () => { for (const t of ['pointerdown', 'keydown']) window.removeEventListener(t, arm, true); };
  for (const t of ['pointerdown', 'keydown']) window.addEventListener(t, arm, true);
  $('orchTempo').addEventListener('input', e => { orchestra.setTempo(+e.target.value); autosave(); });
  $('orchVolume').addEventListener('input', e => { orchestra.setVolume(+e.target.value / 100); autosave(); });
  const picker = createPicker({ engine, camera, count, buffers, state, isEnabled });

  // ---------- loupe ----------
  const loupe = $('loupe'), zoom = loupe.querySelector('canvas'), zctx = zoom.getContext('2d');
  zctx.imageSmoothingEnabled = false;
  function captureLoupe(px, py) {
    const half = Math.floor(zoom.width / 2), left = px - half, top = py - half;
    const sx = Math.max(0, left), sy = Math.max(0, top);
    const w = Math.min(canvas.width, left + zoom.width) - sx, h = Math.min(canvas.height, top + zoom.height) - sy;
    zctx.fillStyle = '#000'; zctx.fillRect(0, 0, zoom.width, zoom.height);
    if (w > 0 && h > 0) zctx.drawImage(canvas, sx, sy, w, h, sx - left, sy - top, w, h);
  }
  function placeLoupe(x, y, pinned) {
    const W = canvas.clientWidth, H = canvas.clientHeight;
    loupe.dataset.pinned = String(pinned);
    if (pinned) { loupe.style.left = (W - 140) + 'px'; loupe.style.top = '14px'; }
    else { loupe.style.left = Math.max(6, Math.min(W - 136, x + 22)) + 'px'; loupe.style.top = Math.max(6, Math.min(H - 160, y - 64)) + 'px'; }
    loupe.dataset.open = 'true';
  }
  function hoverLoupe([x, y]) {
    const r = picker.pick([x, y], 0);
    if (r.direct) { const [px, py] = [Math.floor(x * canvas.width / canvas.clientWidth), Math.floor(y * canvas.height / canvas.clientHeight)]; captureLoupe(px, py); $('loupeName').textContent = displayName(r.index); placeLoupe(x, y, false); }
    else loupe.dataset.open = 'false';
  }
  function drawLoupeAt(i) {
    const p = picker.screenXY(i);
    if (!p) { loupe.dataset.open = 'false'; return; }
    captureLoupe(Math.floor(p[0] * canvas.width / canvas.clientWidth), Math.floor(p[1] * canvas.height / canvas.clientHeight));
    $('loupeName').textContent = displayName(i); placeLoupe(p[0], p[1], true);
  }
  function closeLoupe() { loupePinned = false; loupe.dataset.open = 'false'; loupe.dataset.pinned = 'false'; }
  $('closeLoupe').addEventListener('click', () => { closeLoupe(); requestDraw(); });

  // ---------- selection & lore ----------
  const loreBox = $('loreBox'), altSel = $('altSelect');
  function loreLine(k, v) { const d = document.createElement('div'); d.className = 'loreLine'; const a = document.createElement('span'); a.className = 'loreKey'; a.textContent = k; const b = document.createElement('span'); b.textContent = v; d.append(a, b); return d; }
  function renderLore(i, override = null) {
    loreBox.replaceChildren(); altSel.replaceChildren();
    const o = objects[i]; if (!o) { $('loreCulture').textContent = ''; return; }
    const cultureLabel = CULTURES.find(c => c.key === scene.culture)?.label || '';
    $('loreCulture').textContent = cultureLabel;
    const r = override || reading(i);
    const cult = override ? override.culture : scene.culture;
    if (o.planet) { loreBox.append(loreLine('objet', 'planète du système solaire, position géocentrique du jour ; hors lectures culturelles dans ce prototype')); return; }
    if (override) loreBox.append(loreLine('lecture transposée', `${CULTURES.find(c => c.key === cult)?.label || cult} — affichée à la demande, ne vaut pas attribution`));
    if (cult === 'iau') {
      loreBox.append(loreLine('désignation', `${o.name} · ${o.id}` + (o.con ? ` · région UAI ${o.con}` : '')));
      if (o.dist) loreBox.append(loreLine('distance', `${o.dist < 100 ? o.dist.toFixed(1) : Math.round(o.dist)} pc (${(o.dist * 3.2616).toFixed(0)} al) — parallaxe Hipparcos via HYG`));
      if (o.bv != null) loreBox.append(loreLine('couleur', `B−V ${o.bv.toFixed(2)} (indicatif)`));
      loreBox.append(loreLine('statut', 'nom usuel (UAI / WGSN) ou désignation de Bayer–Flamsteed ; aucune attribution à Hubert Reeves'));
    } else if (cult === 'babylon') {
      if (r.kind === 'none') loreBox.append(loreLine('MUL.APIN', r.detail));
      else {
        loreBox.append(loreLine('sumérien', r.name));
        if (r.akk) loreBox.append(loreLine('akkadien', r.akk));
        if (r.fr) loreBox.append(loreLine('traduction', r.fr));
        if (r.ident) loreBox.append(loreLine('identification', r.ident));
        loreBox.append(loreLine('statut', r.status + (r.kind === 'region' ? ' · lecture de région' : '')));
        if (r.ref) loreBox.append(loreLine('source', r.ref));
      }
      if (!override && r.status === 'transposé') loreBox.append(loreLine('attention', 'scène hors de la fenêtre d\u2019attestation du corpus (≈ 1400–300 av. n. è.) : lecture transposée'));
    } else if (cult === 'aurignacien') {
      loreBox.append(loreLine('attribution', 'aucun nom attesté — indéterminé'));
      for (const key of r.hyp || []) {
        const h = HYPOTHESES[key]; if (!h) continue;
        const det = document.createElement('details'); det.className = 'hyp';
        const sum = document.createElement('summary'); sum.textContent = 'Hypothèse publiée · ' + h.title; det.append(sum);
        for (const [k, v] of [['période', h.period], ['proposition', h.claim], ['auteur', h.author], ['statut', h.status], ['objections', h.objections], ['test possible', h.test]]) det.append(loreLine(k, v));
        loreBox.append(det);
      }
    }
    // « ? » / other readings menu
    const opt = (v, t) => { const e = document.createElement('option'); e.value = v; e.textContent = t; altSel.append(e); };
    opt('', scene.culture === 'aurignacien' ? '? — autres lectures…' : 'Autres lectures…');
    for (const c of CULTURES) {
      if (c.key === scene.culture) continue;
      const rr = readingFor(o, c.key, scene);
      const label = rr.kind === 'none' ? (c.key === 'aurignacien' ? '?' : '—') : rr.name;
      opt('culture:' + c.key, `${c.short} : ${label} (transposé)`);
    }
    const usedIn = formations.layers.filter(l => l.visible && l.verts.includes(i)).map(l => l.title);
    if (usedIn.length) opt('figures', 'Figures affichées utilisant cet astre : ' + usedIn.join(' ; '));
    altSel.hidden = altSel.options.length <= 1;
  }
  altSel.addEventListener('change', e => {
    const v = e.target.value; if (selected < 0 || !v) return;
    if (v.startsWith('culture:')) { const c = v.slice(8); const rr = readingFor(objects[selected], c, scene); renderLore(selected, { ...rr, culture: c, status: 'transposé' }); }
    e.target.selectedIndex = 0;
  });
  function select(i) {
    selected = i;
    const o = objects[i];
    const retro = scene.year !== 'now';
    if (!o) { $('selName').textContent = '—'; $('selMeta').textContent = 'Touchez un astre, ou centrez-le et appuyez sur Entrée.'; $('selFlags').textContent = ''; $('loreCulture').textContent = ''; loreBox.replaceChildren(); altSel.hidden = true; $('status').textContent = 'Aucun astre sélectionné.'; return; }
    const [ra, dec] = radecDeg(o.dir);
    $('selName').textContent = displayName(i);
    $('selMeta').textContent = `${o.planet ? 'planète' : o.name + ' · ' + o.id} · V ${o.V.toFixed(2)}${retro && !o.planet ? ' (modélisée)' : ''} · AD ${(ra / 15).toFixed(3)} h · δ ${dec.toFixed(3)}° (${scene.frame === 'date' ? 'équateur de date' : 'J2000'})`;
    const flags = [];
    if (retro && o.flags.noDist) flags.push('sans distance : déplacement tangentiel seulement');
    if (retro && !o.flags.noDist && o.flags.noRv) flags.push('sans vitesse radiale : perspective incomplète');
    if (retro && !o.planet) flags.push(`V aujourd\u2019hui ${o.V0.toFixed(2)}`);
    $('selFlags').textContent = flags.join(' · ');
    renderLore(i);
    $('status').textContent = `${displayName(i)} · V ${o.V.toFixed(2)}`;
  }

  // ---------- navigation ----------
  function view(ra, dec, fov = state.fov) {
    const top = observer() && obs.proj === 'pano' ? Math.max(-5, 90 - Math.min(fov, 104) / 2) : 89.8; // panorama: never past the zenith
    state.ra = (ra % 360 + 360) % 360; state.dec = THREE.MathUtils.clamp(dec, observer() ? -12 : -89.8, top); state.fov = THREE.MathUtils.clamp(fov, 4, maxFov()); // on the ground one cannot stare into the earth
    requestDraw(); autosave();
  }
  // Targets given in J2000 (figure views, HUD list) or in the base frame (date equator / J2000 per scene.frame).
  function lookAtJ2000(ra, dec, fov) {
    if (scene.frame === 'date' && scene.year !== 'now') { const d = applyMatrix(precessionMatrix(scene.year), unitVector(ra, dec)); const [r2, d2] = radecDeg(d); lookAtBase(r2, d2, fov); } else lookAtBase(ra, dec, fov);
  }
  function lookAtBase(ra, dec, fov) {
    if (!observer()) { view(ra, dec, fov); return; }
    updateFrame();
    const [az, alt] = azOf(eqVector(ra, dec).applyMatrix4(FRAME.matrix));
    view(az, Math.max(alt, -2), fov);
    if (alt < 0) notify(`Sous l’horizon à cette heure (h ${alt.toFixed(0)}°) : faites défiler la nuit, ou changez de saison.`);
  }
  const ndc = new THREE.Vector3();
  function skyAt(x, y) { // direction under a CSS pixel, as [ra, dec] (sphere) or [az, alt] (observer)
    fromScreen(x, y, camera, canvas.clientWidth, canvas.clientHeight, ndc);
    return observer() ? azOf(ndc) : eqOf(ndc);
  }
  const handed = () => observer() ? -1 : 1; // azimuth grows clockwise seen from above: drag sign flips
  function zoomAt(factor, x, y) {
    const before = (x == null) ? null : skyAt(x, y);
    const fov0 = state.fov;
    state.fov = THREE.MathUtils.clamp(state.fov * factor, 4, maxFov());
    if (before) { // keep the sky point under the cursor fixed (tangent-plane approximation)
      updateCamera();
      const after = skyAt(x, y);
      let dra = before[0] - after[0]; if (dra > 180) dra -= 360; if (dra < -180) dra += 360;
      state.ra = (state.ra + dra * Math.min(1, Math.cos(state.dec * D) / Math.max(.22, Math.cos(state.dec * D))) + 360) % 360;
      state.dec = THREE.MathUtils.clamp(state.dec + (before[1] - after[1]), -89.8, 89.8);
    }
    if (state.fov !== fov0) { closeLoupe(); requestDraw(); autosave(); }
  }
  const position = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function clickAt(p, radius) {
    paint();
    if (formations.drawing) {
      const r = picker.pick(p, radius, { exclude: -1, starsOnly: true });
      formations.hit(r.index);
      requestDraw();
      return;
    }
    const r = picker.pick(p, radius);
    select(r.index);
    if (r.index >= 0) { loupePinned = true; drawLoupeAt(r.index); if (!r.direct) $('status').textContent += ' · astre le plus visible à proximité'; }
    else closeLoupe();
    requestDraw();
  }

  let drag = null, pinch = null; const touches = new Map(); let lastTouchTap = 0;
  canvas.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    canvas.setPointerCapture?.(e.pointerId);
    if (e.pointerType === 'touch') {
      touches.set(e.pointerId, position(e));
      if (touches.size >= 2) { const [a, b] = touches.values(); pinch = { d: Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1])), fov: state.fov }; drag = null; return; }
    }
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ra: state.ra, dec: state.dec, moved: false, type: e.pointerType };
  });
  canvas.addEventListener('pointermove', e => {
    if (touches.has(e.pointerId)) touches.set(e.pointerId, position(e));
    if (pinch && touches.size >= 2) { const [a, b] = touches.values(); const d = Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1])); state.fov = THREE.MathUtils.clamp(pinch.fov * pinch.d / d, 4, maxFov()); requestDraw(); return; }
    if (drag && drag.id === e.pointerId) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) > 4) drag.moved = true;
      if (drag.moved) { const k = state.fov / Math.max(1, canvas.clientHeight); closeLoupe(); view(drag.ra + handed() * dx * k / Math.max(.22, Math.cos(drag.dec * D)), drag.dec + dy * k); }
      return;
    }
    if (e.pointerType === 'mouse') {
      pointer = position(e);
      if (formations.drawing) { const r = picker.pick(pointer, 12, { starsOnly: true }); hoverCandidate = r.index; }
      requestDraw();
    }
  });
  function release(e, activate) {
    const wasTouch = touches.has(e.pointerId);
    touches.delete(e.pointerId);
    if (touches.size < 2) pinch = null;
    if (!drag || drag.id !== e.pointerId) return;
    const d = drag; drag = null;
    if (activate && !d.moved) {
      if (d.type === 'touch') lastTouchTap = performance.now();
      clickAt(position(e), d.type === 'touch' ? 24 : 10);
    }
  }
  canvas.addEventListener('pointerup', e => release(e, true));
  canvas.addEventListener('pointercancel', e => release(e, false));
  canvas.addEventListener('lostpointercapture', e => { if (drag && drag.id === e.pointerId && !drag.moved) return; release(e, false); });
  canvas.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') { pointer = null; hoverCandidate = -1; if (!loupePinned) loupe.dataset.open = 'false'; requestDraw(); } });
  canvas.addEventListener('wheel', e => { e.preventDefault(); const dy = e.deltaMode === 0 ? e.deltaY : e.deltaY * 24; const [x, y] = position(e); zoomAt(Math.exp(THREE.MathUtils.clamp(dy / 400, -.42, .42)), x, y); }, { passive: false });
  canvas.addEventListener('keydown', e => {
    const moves = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] };
    const mv = moves[e.key];
    if (observer() && e.code.startsWith('Numpad') && transportKey(e)) { /* keypad transport wins over NumLock-off arrows */ }
    else if (mv) view(state.ra + handed() * mv[0] * state.fov / 60, state.dec + mv[1] * state.fov / 60);
    else if (e.key === '+' || e.key === '=' || e.code === 'NumpadAdd') zoomAt(.8);
    else if (e.key === '-' || e.code === 'NumpadSubtract') zoomAt(1.25);
    else if (observer() && e.code === 'Space') togglePlay();
    else if (observer() && (e.key === 'n' || e.key === 'N')) stepNight(1);
    else if (observer() && (e.key === 'p' || e.key === 'P')) stepNight(-1);
    else if (observer() && transportKey(e)) { /* handled */ }
    else if (e.key === 'Enter') clickAt([canvas.clientWidth / 2, canvas.clientHeight / 2], 12);
    else if (e.key === 'Escape') { if (formations.drawing) formations.stop(); else { closeLoupe(); select(-1); } requestDraw(); }
    else return;
    e.preventDefault();
  });

  // ---------- controls ----------
  function updateControls() {
    $('schema').setAttribute('aria-pressed', String(!state.realistic));
    $('photo').setAttribute('aria-pressed', String(state.realistic));
    $('diffuse').hidden = !state.realistic;
    $('exposureValue').textContent = `${$('exposure').value} %`;
    document.querySelectorAll('input[data-band]').forEach((box, k) => { box.checked = !!state.bits[k]; box.parentElement.querySelector('small').textContent = `${['V ≤ 2', '2 < V ≤ 4', '4 < V ≤ 6', '6 < V ≤ 7,5'][k]} · ${(state.bandCounts?.[k] || 0).toLocaleString('fr-FR')}`; });
    $('count').textContent = (state.bandCounts || []).reduce((n, v, i) => n + v * state.bits[i], 0).toLocaleString('fr-FR') + ' étoiles affichées';
    $('planetsRow').hidden = scene.year !== 'now';
    if (selected >= 0 && !isEnabled(selected)) { select(-1); closeLoupe(); }
    requestDraw(); autosave();
  }
  $('schema').addEventListener('click', () => { state.realistic = false; updateControls(); });
  $('photo').addEventListener('click', () => { state.realistic = true; updateControls(); });
  document.querySelectorAll('input[data-band]').forEach(box => box.addEventListener('change', () => { state.bits[+box.dataset.band] = +box.checked; updateControls(); }));
  $('allStars').addEventListener('change', e => { state.bits = e.target.checked ? [1, 1, 1, state.bits[3]] : [0, 0, 0, 0]; updateControls(); });
  $('milky').addEventListener('change', e => { state.milky = e.target.checked; requestDraw(); });
  $('ghost').addEventListener('change', e => { state.ghost = e.target.checked; requestDraw(); autosave(); });
  $('planets').addEventListener('change', e => { state.planets = e.target.checked; updateControls(); });
  $('exposure').addEventListener('input', e => { state.exposure = +e.target.value / 100; updateControls(); });
  $('less').addEventListener('click', () => zoomAt(1 / .75));
  $('more').addEventListener('click', () => zoomAt(.75));
  const target = $('target');
  const pgroup = document.createElement('optgroup'); pgroup.label = 'Planètes (aujourd’hui)';
  planetary.forEach(p => { const o = document.createElement('option'); o.value = p.id; o.textContent = p.name; pgroup.append(o); });
  target.append(pgroup);
  target.addEventListener('change', e => {
    const v = e.target.value;
    if (v.startsWith('planet:')) { if (scene.year !== 'now') { notify('Les planètes ne sont calculées que pour le ciel d’aujourd’hui.'); return; } state.planets = $('planets').checked = true; updateControls(); const i = byId.get(v); const [ra, dec] = radecDeg(objects[i].dir); lookAtBase(ra, dec, 44); }
    else { const [ra, dec, fov] = v.split(',').map(Number); lookAtJ2000(ra, dec, fov); }
    e.target.selectedIndex = 0;
  });
  // scene & frame
  const sceneSel = $('scene');
  SCENES.forEach(s => { const o = document.createElement('option'); o.value = s.key; o.textContent = s.label; sceneSel.append(o); });
  function renderCaption() {
    const retro = scene.year !== 'now';
    const cl = CULTURES.find(c => c.key === scene.culture)?.short || '';
    const place = observer() ? ` · depuis ${SITES.find(x => x.key === obs.site)?.label || 'le sol'} (horizon géométrique, temps solaire moyen local)` : ' · sans lieu ni horizon';
    $('figCaption').textContent = retro ? `Fig. — Ciel calculé · ${scene.label} (année ${scene.year}) · ${scene.frame === 'date' ? 'équateur de date' : 'repère J2000'}${place} · lectures : ${cl} · figures modernes en projection rétrospective` : `Fig. — Ciel contemporain · ${observer() ? 'équateur de date' : 'sphère équatoriale J2000'}${place} · lectures : ${cl}`;
  }
  function setScene(key, { userChoice = false } = {}) {
    const s = SCENES.find(x => x.key === key) || SCENES[0];
    Object.assign(scene, { key: s.key, year: s.year, label: s.label, convention: s.convention });
    sceneSel.value = s.key;
    rebuildScene();
    const retro = s.year !== 'now';
    document.body.dataset.retro = String(retro);
    const cl = CULTURES.find(c => c.key === scene.culture)?.short || '';
    renderCaption();
    $('sceneNote').textContent = s.note + (retro ? ` · obliquité ${obliquity(s.year).toFixed(2)}° · pôle de date à ${(Math.acos(Math.min(1, equatorPole(s.year)[2])) / D).toFixed(1)}° du pôle actuel` : '');
    if (selected >= 0) select(selected);
    $('ghostRow').hidden = !retro;
    if (userChoice && s.figures) {
      let first = null;
      for (const k of s.figures) { const layer = formations.addEditorial(k); if (!first) first = layer; }
      if (first && first.key) { const f = formations.editorialByKey(first.key); if (f) { const [ra, dec, fov] = f.view; lookAtJ2000(ra, dec, fov); } }
      notify(`${first ? first.title : 'Figure'} projetée à ${s.label} — en pointillé, sa forme d’aujourd’hui dans le même repère.`);
    }
    formations.renderPanel();
    updateControls();
    syncAll();
  }
  sceneSel.addEventListener('change', e => { const sc = SCENES.find(x => x.key === e.target.value); if (sc && sc.culture) setCulture(sc.culture, false); setScene(e.target.value, { userChoice: true }); });
  const cultureSel = $('culture'), cultureSel2 = $('culture2');
  CULTURES.forEach(c => { for (const sel of [cultureSel, cultureSel2]) { const o = document.createElement('option'); o.value = c.key; o.textContent = c.label; sel.append(o); } });
  function setCulture(key, repaint = true) {
    scene.culture = CULTURES.some(c => c.key === key) ? key : 'iau';
    cultureSel.value = scene.culture; cultureSel2.value = scene.culture;
    const c = CULTURES.find(x => x.key === scene.culture);
    $('cultureNote').textContent = c.note;
    document.body.dataset.culture = scene.culture;
    syncAll();
    if (repaint) { if (selected >= 0) select(selected); formations.renderPanel(); requestDraw(); autosave(); }
  }
  cultureSel.addEventListener('change', e => setCulture(e.target.value));
  cultureSel2.addEventListener('change', e => setCulture(e.target.value));
  document.querySelectorAll('input[name=frame]').forEach(r => r.addEventListener('change', e => { scene.frame = e.target.value; setScene(scene.key); }));

  // ---------- observer: site, clock, pad ----------
  const siteSel = $('site'), siteSel2 = $('site2');
  SITES.forEach(st => { for (const sel of [siteSel, siteSel2]) { const o = document.createElement('option'); o.value = st.key; o.textContent = st.label; sel.append(o); } });
  function applySite(st, lat, lon, { keepView = true } = {}) {
    const forward = keepView ? viewVector(state.ra, state.dec) : null; // current direction, in the display frame of the old mode
    const was = observer(); const oldMatrix = FRAME.matrix.clone();
    obs.site = st.key; obs.lat = lat; obs.lon = lon;
    siteSel.value = siteSel2.value = st.key;
    if (observer() && scene.frame !== 'date') { scene.frame = 'date'; document.querySelector('input[name=frame][value=date]').checked = true; rebuildScene(); }
    document.querySelector('input[name=frame][value=j2000]').disabled = observer();
    document.body.dataset.observer = String(observer());
    $('timeBar').hidden = $('pad').hidden = $('observerControls').hidden = !observer();
    $('siteNote').textContent = observer() ? `${st.note || ''} φ ${lat.toFixed(2)}°, λ ${lon.toFixed(2)}° · horizon géométrique (relief ignoré) · ${lat < 0 ? 'hémisphère sud' : 'hémisphère nord'}` : (st.note || 'La sphère montre toutes les directions, sans horizon : choisissez un lieu pour voir ce qui se lève et ce qui reste caché.');
    renderCaption();
    $('footMode').textContent = observer() ? `DEPUIS LE SOL · ${st.label.toUpperCase()}` : 'SPHÈRE DE DIRECTIONS · 360°';
    updateFrame();
    if (forward) {
      if (observer() && !was) { const [az, alt] = azOf(forward.applyMatrix4(FRAME.matrix)); state.ra = az; state.dec = Math.max(alt, 5); }
      else if (!observer() && was) { const [ra, dec] = eqOf(forward.applyMatrix4(oldMatrix.invert())); state.ra = ra; state.dec = dec; }
    } else if (observer() && (state.dec < 5 || !Number.isFinite(state.dec))) { state.dec = 25; } // restored session: never start looking into the ground
    if (!observer()) { obs.playing = false; $('play').setAttribute('aria-pressed', 'false'); $('play').textContent = '▶'; }
    syncTimeInputs(); syncAll();
    if (selected >= 0) select(selected);
    requestDraw(); autosave();
  }
  function setSite(key, { userChoice = false } = {}) {
    const st = SITES.find(x => x.key === key) || SITES[0];
    if (st.key === 'mine') {
      if (!navigator.geolocation) { notify('Géolocalisation indisponible dans ce navigateur.'); setSite('none'); return; }
      $('siteNote').textContent = 'Demande de position au navigateur…';
      navigator.geolocation.getCurrentPosition(pos => { applySite(st, Math.round(pos.coords.latitude * 100) / 100, Math.round(pos.coords.longitude * 100) / 100); notify('Position arrondie à 0,01° — conservée dans ce navigateur seulement.'); },
        () => { notify('Position refusée ou indisponible : lieu de repli, Paris.'); setSite('paris'); }, { timeout: 8000, maximumAge: 600000 });
      return;
    }
    applySite(st, st.lat, st.lon);
    if (userChoice && observer()) { setDirection(1); if (!obs.playing) togglePlay(true); notify(`${st.label} : le temps défile (${SPEEDS[obs.speed].label}). Pavé numérique : 1/2 lecture/pause · 4/5 arrière/avant · 7/8 plus vite/moins vite · 3/6/9 réinitialiser · 0 lieu suivant.`); }
  }
  siteSel.addEventListener('change', e => setSite(e.target.value, { userChoice: true }));
  siteSel2.addEventListener('change', e => setSite(e.target.value, { userChoice: true }));
  // Numeric keypad transport (Cheikh, 06/11): pairs in rows — 1/2 play/pause, 4/5 rewind/forward, 7/8 faster/slower;
  // 3/6/9 reset the row (stop & midnight, forward, normal speed); 0 next place, . next epoch. Plain digits work too.
  function transportKey(e) {
    const k = e.code.startsWith('Numpad') ? e.code.slice(6) : (e.key.length === 1 ? e.key : '');
    switch (k) {
      case '1': togglePlay(true); break;
      case '2': togglePlay(false); break;
      case '3': togglePlay(false); setClock(0, 0); notify('Arrêt · retour au minuit du solstice d’hiver.'); break;
      case '4': setDirection(-1); togglePlay(true); break;
      case '5': setDirection(1); togglePlay(true); break;
      case '6': setDirection(1); break;
      case '7': setSpeed(nearestSpeed() + 1); break;
      case '8': setSpeed(nearestSpeed() - 1); break;
      case '9': setSpeed(SPEED_NORMAL); break;
      case '0': cycleSite(1); break;
      case 'Decimal': case '.': case ',': cycleScene(1); break;
      default: return false;
    }
    return true;
  }
  function setDirection(d) { obs.dir = d; obs.rate = d * (Math.abs(obs.rate) || SPEEDS[obs.speed].s || 3600); $('rewind').setAttribute('aria-pressed', String(d < 0)); $('forward').setAttribute('aria-pressed', String(d > 0)); renderSpeed(); }
  function setSpeed(i) {
    obs.speed = Math.max(0, Math.min(SPEEDS.length - 1, i)); obs.acc = 0;
    const sp = SPEEDS[obs.speed];
    if (sp.days) { obs.strobo = sp.days; } else { obs.strobo = 0; obs.rate = obs.dir * sp.s; }
    renderSpeed(); autosave();
  }
  function nearestSpeed() { if (obs.strobo) return obs.speed; const a = Math.abs(obs.rate); let best = 0; SPEEDS.forEach((sp, i) => { if (sp.s && Math.abs(Math.log((sp.s) / Math.max(1, a))) < Math.abs(Math.log((SPEEDS[best].s || 1) / Math.max(1, a)))) best = i; }); return best; }
  function setRate(r) { // fluid control (slider): signed seconds of scenario per real second
    obs.strobo = 0; obs.rate = Math.max(-RATE_MAX, Math.min(RATE_MAX, r)); if (r !== 0) obs.dir = Math.sign(r);
    obs.speed = nearestSpeed();
    $('rewind').setAttribute('aria-pressed', String(obs.dir < 0)); $('forward').setAttribute('aria-pressed', String(obs.dir > 0));
    renderSpeed(true); if (r !== 0 && !obs.playing) togglePlay(true);
  }
  function renderSpeed(fromSlider = false) {
    $('speedLabel').textContent = obs.strobo ? (obs.dir < 0 ? '◀ ' : '') + SPEEDS[obs.speed].label : fmtRate(obs.rate);
    $('slower').disabled = obs.speed === 0; $('faster').disabled = obs.speed === SPEEDS.length - 1;
    if (!fromSlider) $('rate').value = obs.strobo ? obs.dir * 100 : sliderFromRate(obs.rate);
  }
  function cycleSite(n) { const keys = SITES.filter(s => s.key !== 'mine').map(s => s.key); const i = keys.indexOf(obs.site); setSite(keys[(i + n + keys.length) % keys.length], { userChoice: true }); }
  function cycleScene(n) { const i = SCENES.findIndex(s => s.key === scene.key); const sc = SCENES[(i + n + SCENES.length) % SCENES.length]; if (sc.culture) setCulture(sc.culture, false); setScene(sc.key, { userChoice: true }); }
  function togglePlay(force) {
    obs.playing = force ?? !obs.playing;
    $('play').setAttribute('aria-pressed', String(obs.playing)); $('play').textContent = obs.playing ? '❚❚' : '▶';
    lastTick = 0; if (obs.playing) { if (!loopRunning) requestAnimationFrame(animate); } else autosave();
  }
  function stepNight(n) { obs.tDays += n; obs.acc = 0; recordTracks(obs.tDays - n, obs.tDays, true); syncTimeInputs(); requestDraw(); autosave(); }
  $('play').addEventListener('click', () => togglePlay());
  $('nextNight').addEventListener('click', () => stepNight(1));
  $('prevNight').addEventListener('click', () => stepNight(-1));
  $('faster').addEventListener('click', () => setSpeed(obs.speed + 1));
  $('slower').addEventListener('click', () => setSpeed(obs.speed - 1));
  $('rewind').addEventListener('click', () => { setDirection(-1); togglePlay(true); });
  $('forward').addEventListener('click', () => { setDirection(1); togglePlay(true); });
  $('padToggle').addEventListener('click', () => { const on = document.body.dataset.pad !== 'on'; document.body.dataset.pad = on ? 'on' : 'off'; $('padToggle').setAttribute('aria-pressed', String(on)); });
  $('rate').addEventListener('input', e => setRate(rateFromSlider(+e.target.value)));
  $('rate').addEventListener('change', () => autosave());
  function setProjection(p) { obs.proj = PROJ_LABEL[p] ? p : 'plan'; $('projBtn').textContent = PROJ_LABEL[obs.proj]; $('projBtn').title = 'Projection : vue droite (comme un appareil photo, lignes droites, champ ≤ 75°) → panorama (horizon droit, champ large) → fish-eye (stéréographique)'; updateFrame(); view(state.ra, state.dec); requestDraw(); autosave(); }
  $('projBtn').addEventListener('click', () => setProjection(PROJ_NEXT[obs.proj] || 'plan'));
  function setDaylight(on) { obs.daylight = on; $('dayBtn').setAttribute('aria-pressed', String(on)); $('dayBtn').textContent = on ? 'jour : on' : 'jour : off'; requestDraw(); autosave(); }
  $('dayBtn').addEventListener('click', () => setDaylight(!obs.daylight));
  // ---------- tracking (long exposure) ----------
  trk = createTracks($('trails'));
  const trackSel = $('trackSel');
  const TRACKABLE = [...FIGURES, ...MESOPOTAMIA].filter(f => f.key);
  function fillTrackSel() {
    trackSel.replaceChildren();
    const add = (v, t) => { const o = document.createElement('option'); o.value = v; o.textContent = t; trackSel.append(o); };
    add('', trk.tracks.length ? `Suivis : ${trk.tracks.map(t => t.label).join(' · ')}` : 'Suivre (pose longue)…');
    add('sel', '◎ astre sélectionné');
    for (const f of TRACKABLE) add('fig:' + f.key, (trk.has('fig:' + f.key) ? '✓ ' : '') + (f.short || f.title));
    trackSel.value = '';
  }
  function memberIndices(f) {
    const ids = f.vertices || [...new Set((f.chains || []).flat())];
    return ids.map(id => byId.get(id)).filter(i => i != null);
  }
  function trackBase(key) {
    const v = new THREE.Vector3(), P = buffers.positions;
    if (key.startsWith('star:')) { const i = +key.slice(5); return v.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); }
    const f = TRACKABLE.find(x => 'fig:' + x.key === key); if (!f) return null;
    for (const i of memberIndices(f)) v.add(new THREE.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]));
    return v.lengthSq() ? v.normalize() : null;
  }
  function startTrack(key, label) {
    const base = trackBase(key); if (!base) return;
    if (trk.has(key)) { trk.remove(key); notify(`Suivi arrêté : ${label}.`); fillTrackSel(); syncAll(); requestDraw(); return; }
    trk.add(key, label, base);
    recordTracks(obs.tDays, obs.tDays, true);
    if (key.startsWith('fig:')) { const f = TRACKABLE.find(x => 'fig:' + x.key === key); if (!formations.layers.some(l => l.key === f.key && l.visible)) formations.addEditorial(f.key); lookAtJ2000(...f.view.slice(0, 2), Math.max(state.fov, 80)); }
    if (!obs.playing) togglePlay(true);
    notify(`Suivi : ${label}. La trace brille la nuit (Soleil sous −12°) et reste pâle le jour : le cercle quotidien est le même chaque jour, ce sont les arcs nocturnes qui tournent avec les saisons. Mode « strobo » : un point par nuit.`);
    fillTrackSel(); syncAll(); requestDraw();
  }
  trackSel.addEventListener('change', e => {
    const v = e.target.value; if (!v) return;
    if (v === 'sel') { if (selected < 0) { notify('Sélectionnez d’abord une étoile (clic), puis « astre sélectionné ».'); fillTrackSel(); syncAll(); return; } startTrack('star:' + selected, displayName(selected)); }
    else { const f = TRACKABLE.find(x => 'fig:' + x.key === v); startTrack(v, f.short || f.title); }
  });
  $('trackClear').addEventListener('click', () => { trk.clear(); recordTracks(obs.tDays, obs.tDays, true); requestDraw(); });
  $('trackStop').addEventListener('click', () => { trk.reset(); fillTrackSel(); syncAll(); requestDraw(); });
  fillTrackSel();
  const dayIn = $('dayOfYear'), hourIn = $('hourOfNight');
  function syncTimeInputs() {
    const day = Math.floor(obs.tDays + 0.5), minutes = Math.round((obs.tDays - day) * 1440);
    dayIn.value = ((day % 365) + 365) % 365; hourIn.value = Math.max(-720, Math.min(720, minutes));
    renderSpeed();
  }
  function setClock(day, minutes) { const t0 = obs.tDays; obs.tDays = day + minutes / 1440; obs.acc = 0; recordTracks(t0, obs.tDays, true); requestDraw(); autosave(); }
  dayIn.addEventListener('input', () => setClock(+dayIn.value, +hourIn.value));
  hourIn.addEventListener('input', () => setClock(Math.floor(obs.tDays + 0.5), +hourIn.value));
  function renderClock() {
    const sun = obs.sun; if (!sun) return;
    const minutes = Math.round((obs.tDays - Math.floor(obs.tDays)) * 1440) % 1440; // local mean solar time, tDays = 0 is midnight (Sun lowest)
    const hh = String(Math.floor(minutes / 60)).padStart(2, '0'), mm = String(minutes % 60).padStart(2, '0');
    const alt = obs.sunAlt;
    const phase = alt > 0 ? 'jour' : alt > -6 ? 'crépuscule civil' : alt > -12 ? 'crépuscule nautique' : alt > -18 ? 'crépuscule astronomique' : 'nuit noire';
    const season = seasonLabel(sun.lambda, obs.lat < 0);
    $('clock').innerHTML = `<b>${hh} h ${mm}</b> TSML · ${season}${trk && trk.tracks.length ? ` · pose : ${Math.max(0, obs.tDays - Math.min(...trk.tracks.map(t => t.since ?? obs.tDays))).toFixed(1)} j` : ''}`;
    const g = $('dayGauge'); g.querySelector('i').style.left = `${((alt + 90) / 180 * 100).toFixed(1)}%`;
    g.querySelector('.glyph').textContent = alt > 0 ? '☀' : alt > -18 ? '◐' : '☾';
    g.querySelector('.gText').textContent = `Soleil ${alt >= 0 ? '+' : '−'}${Math.abs(alt).toFixed(0)}° · ${phase}`;
    $('dayValue').textContent = `J+${((Math.floor(obs.tDays + 0.5) % 365) + 365) % 365} · ${season}`;
    $('hourValue').textContent = `${hh} h ${mm}`;
  }
  // mini motion pad (touch): hold to keep turning
  let padTimer = 0;
  function padStep(kind) {
    const step = state.fov / 14;
    if (kind === 'zenith') { view(state.ra, 89.8); return; }
    const d = { up: [0, step], down: [0, -step], left: [-step, 0], right: [step, 0] }[kind];
    view(state.ra + handed() * d[0], state.dec + d[1]);
  }
  for (const b of $('pad').querySelectorAll('button')) {
    const start = e => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); padStep(b.dataset.pad); clearInterval(padTimer); if (b.dataset.pad !== 'zenith') padTimer = setInterval(() => padStep(b.dataset.pad), 90); };
    const stop = () => clearInterval(padTimer);
    b.addEventListener('pointerdown', start); b.addEventListener('pointerup', stop); b.addEventListener('pointercancel', stop); b.addEventListener('lostpointercapture', stop);
  }
  $('drawerToggle').addEventListener('click', () => { const open = document.body.dataset.drawer !== 'open'; document.body.dataset.drawer = open ? 'open' : 'closed'; $('drawerToggle').setAttribute('aria-expanded', String(open)); });
  $('drawerClose').addEventListener('click', () => { document.body.dataset.drawer = 'closed'; $('drawerToggle').setAttribute('aria-expanded', 'false'); });

  // NEW? badge (suite rule: changes colour, then disappears after 15 s unless opened)
  const badge = $('newBadge');
  const t1 = setTimeout(() => badge.classList.add('late'), 9000);
  const t2 = setTimeout(() => { if (!badge.classList.contains('opened')) badge.hidden = true; }, 15000);
  badge.addEventListener('click', () => { clearTimeout(t1); clearTimeout(t2); badge.classList.add('opened'); $('about').hidden = !$('about').hidden; });
  $('aboutClose').addEventListener('click', () => { $('about').hidden = true; });

  // toast
  let toastTimer = 0;
  function notify(text, action) {
    const t = $('toast'); t.replaceChildren();
    const span = document.createElement('span'); span.textContent = text; t.append(span);
    if (action) { const b = document.createElement('button'); b.type = 'button'; b.textContent = action.label; b.addEventListener('click', () => { action.action(); t.hidden = true; }); t.append(b); }
    t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, action ? 7000 : 3500);
  }

  // ---------- persistence ----------
  let saveTimer = 0;
  function autosave() { clearTimeout(saveTimer); saveTimer = setTimeout(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ paleo: formations.serialise(), state: { ra: state.ra, dec: state.dec, fov: state.fov, realistic: state.realistic, bits: state.bits, milky: state.milky, exposure: state.exposure, ghost: state.ghost }, scene: { key: scene.key, frame: scene.frame, culture: scene.culture }, obs: { site: obs.site, lat: obs.lat, lon: obs.lon, tDays: obs.tDays, speed: obs.speed, rate: obs.rate, proj: obs.proj, daylight: obs.daylight }, orchestra: { tempo: orchestra.master.tempo, volume: orchestra.master.volume, reading: orchestra.master.reading, scale: orchestra.master.scale, root: orchestra.master.root, follow: orchestra.master.follow, wanted: soundWanted }, v: SAVE_VERSION })); } catch { /* storage unavailable */ } }, 400); }
  function restore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY); if (!raw) return false;
      const s = JSON.parse(raw);
      Object.assign(state, s.state || {}); if (!Array.isArray(state.bits) || state.bits.length !== 4) state.bits = [1, 1, 1, 0];
      $('exposure').value = Math.round(state.exposure * 100); $('ghost').checked = state.ghost !== false;
      if (s.scene) { scene.frame = s.scene.frame || 'date'; document.querySelector(`input[name=frame][value=${scene.frame}]`).checked = true; setCulture(s.scene.culture || 'iau', false); setScene(s.scene.key); } else { setCulture('iau', false); setScene('now'); }
      if (s.paleo) formations.load(s.paleo, { replace: true });
      if (s.orchestra) { orchestra.setTempo(s.orchestra.tempo); orchestra.master.volume = Math.max(0, Math.min(1, +s.orchestra.volume || .65)); $('orchTempo').value = orchestra.master.tempo; $('orchVolume').value = Math.round(orchestra.master.volume * 100);
        if (s.orchestra.reading) orchestra.setReading(s.orchestra.reading); if (s.orchestra.scale) orchestra.setScale(s.orchestra.scale); if (s.orchestra.root) orchestra.setRoot(s.orchestra.root); if (typeof s.orchestra.follow === 'boolean') orchestra.setFollow(s.orchestra.follow); if (s.orchestra.wanted === false) soundWanted = false; }
      if (!s.v || s.v < 28) s.obs = { site: 'chauvet', tDays: -0.25, speed: SPEED_NORMAL }; // older sessions: open on the ground, at dusk
      if (s.obs && s.obs.proj && s.v >= SAVE_VERSION) obs.proj = PROJ_LABEL[s.obs.proj] ? s.obs.proj : 'plan'; // older sessions: back to the straight view
      if (s.obs && s.obs.daylight) obs.daylight = true;
      if (s.obs && Number.isFinite(s.obs.rate) && s.v >= SAVE_VERSION) obs.rate = s.obs.rate;
      if (s.obs && s.obs.site && s.obs.site !== 'none') { obs.tDays = +s.obs.tDays || 0; obs.speed = (s.v >= SAVE_VERSION && SPEEDS[s.obs.speed]) ? s.obs.speed : SPEED_NORMAL; const st = SITES.find(x => x.key === s.obs.site); if (st && st.key === 'mine' && s.obs.lat != null) applySite(st, s.obs.lat, s.obs.lon, { keepView: false }); else if (st && st.lat != null) applySite(st, st.lat, st.lon, { keepView: false }); }
      if (!(s.v >= SAVE_VERSION)) state.fov = Math.min(state.fov, 60); // sessions older than v3.2: straight view, moderate field
      return true;
    } catch (e) { console.warn('restore failed', e); return false; }
  }

  // ---------- boot ----------
  function resize() { const w = Math.max(1, $('sky').clientWidth), h = Math.max(1, $('sky').clientHeight); engine.resize(w, h); camera.aspect = w / h; requestDraw(); }
  new ResizeObserver(resize).observe($('sky'));
  image.addEventListener('load', requestDraw);
  image.addEventListener('error', () => { $('sceneNote').textContent += ' · fond diffus indisponible'; });
  image.src = texture;
  $('epoch').textContent = now.toLocaleString('fr-FR') + ' · planètes géocentriques J2000';
  if (!restore()) { setCulture('iau', false); setScene('now'); obs.tDays = -0.25; const st = SITES.find(x => x.key === 'chauvet'); applySite(st, st.lat, st.lon, { keepView: false }); state.ra = 180; state.dec = 25; state.fov = 60; }
  state.fov = Math.min(state.fov, maxFov()); $('projBtn').textContent = PROJ_LABEL[obs.proj];
  if (!observer()) applySite(SITES[0], null, null, { keepView: false });
  else { setDirection(1); setTimeout(() => togglePlay(true), 300); } // on the ground the sky moves by itself
  resize(); updateControls(); select(-1); renderOrchestra(orchestra.master);
  enhanceAll();
  document.body.dataset.ready = 'true';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) { animating = true; animate(); }
  document.addEventListener('visibilitychange', () => { animating = !document.hidden && !reduced; if ((animating || obs.playing) && !loopRunning) requestAnimationFrame(animate); });
  window.PAP = { orchestra, toggleSound, state, scene, obs, objects, formations, setScene, setCulture, setSite, setClock, togglePlay, stepNight, setSpeed, setDirection, SPEEDS, setRate, setProjection, setDaylight, startTrack, tracks: () => trk.tracks.map(t => ({ key: t.key, n: t.pts.length / 4, night: t.pts.filter((x, k) => k % 4 === 3 && (x & 1)).length })), view, select, engine: engine.name, FRAME, altitudeOf: name => { const o = objects.find(x => x.name === name); if (!o || !observer()) return null; updateFrame(); return altitude(o.dir, obs.lat, obs.lst); }, screenXY: name => { const i = objects.findIndex(o => o.name === name); return i >= 0 ? picker.screenXY(i) : null; } }; // debug / test hook
}

try { start(); } catch (error) { const e = $('error'); e.hidden = false; e.textContent = 'Le navigateur ne peut pas ouvrir le ciel. ' + (error?.message || ''); console.error(error); }
