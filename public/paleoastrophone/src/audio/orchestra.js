import * as THREE from '../three.module.min.js';
import { SoundEngine } from '../archeo/audio.js';
import { SCALES, FAMILIES, makeGenome, degreeMidi, clamp, noteName, scalePeriod, newSeed, buildSequence, pointsToRaw, interpolateRadius, radiusDegree } from '../archeo/core.js';

// Orchestra (v3.3): every formation is an Archéophone strate whose melody is COMPUTED FROM THE DRAWING ITSELF, with
// Archéophone's own sequencer (`buildSequence`, imported unchanged from src/archeo/core.js):
//   · reading "tracé": the stick figure is walked edge after edge, in the order it was drawn; each star reached is a note
//     (pitch = its distance to the figure's centre), the length of each edge is the note's duration (pencil sequence).
//   · reading "tracé continu" (Archéophone's trace tool): the whole line is sampled, pitch follows the walking point.
//     Same drawing → same melody. A known figure therefore has a known melody (for a given reading, scale and root).
//   · reading "crayon" (Archéophone's pencil tool): each star is a point, its angle around the centre places it in the
//     cycle (counted from the celestial pole: fixed melody), its distance to the centre gives the pitch.
//   · reading "crayon tournant": same, angle counted from the zenith: the melody turns with the sky (v3.0 behaviour).
// Several displayed figures play together on one clock and, by default, in one scale and one root (they harmonise);
// each figure keeps its own cycle length (polymetry), register and timbre, all derived from its content.
// The sky modulates, it does not compose: silent below the horizon, duller near it, 100 % looked at, 30 % behind.
// Nothing here is attested: mapping stars to notes is a design convention of Paléophone, stated in the UI.
export { SCALES, FAMILIES, noteName };
export const PITCH_MODES = [['rayon', 'distance au centre (règle Archéophone)'], ['eclat', 'éclat (brillante = grave)'], ['couleur', 'couleur B−V (bleue = aiguë)']];
export const READINGS = [
  ['trace', 'Tracé — une note par étoile, dans l’ordre du dessin ; la longueur des arêtes fait le rythme'],
  ['traceGlisse', 'Tracé continu — toute la ligne, en notes conjointes (outil Trace d’Archéophone)'],
  ['crayon', 'Crayon — chaque étoile placée par son angle autour du centre'],
  ['crayonCiel', 'Crayon tournant — angle compté depuis le zénith : la mélodie tourne avec le ciel'],
];
const D = Math.PI / 180, REGISTERS = [-12, 0, 0, 12];
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

/** Identity of a formation's melody: what is drawn, not when or under which name. */
export function contentKey(layer) {
  if (layer.type === 'editorial' && layer.key) return 'fig:' + layer.key;
  const e = (layer.edgeIds || []).map(([a, b]) => a + '>' + b).join('|');
  return 'trace:' + (e || [...(layer.vertexIds || [])].sort().join('|'));
}

// layer.sound: { v:2, on: true|false|undefined (undefined = follows the orchestra), seed|null, family|null, scale|null,
//   register|null, octaves, pitch, volume, space, beats (0 = from the drawing), passages, pad }
export function defaultSound() { return { v: 2, seed: null, family: null, scale: null, register: null, octaves: 2, pitch: 'rayon', volume: .7, space: .55, beats: 0, passages: true, pad: false }; }
export function cleanSound(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const d = defaultSound(), num = (v, f, a, b) => Number.isFinite(+v) && v !== null && v !== '' ? clamp(+v, a, b) : f, opt = (v, a, b) => v === null || v === undefined || !Number.isFinite(+v) ? null : clamp(+v, a, b);
  const s = {
    v: 2, seed: raw.seed === null || raw.seed === undefined || !Number.isFinite(+raw.seed) ? null : (+raw.seed) >>> 0,
    family: raw.family === null || raw.family === undefined ? null : Math.round(opt(raw.family, 0, FAMILIES.length - 1)),
    scale: Object.hasOwn(SCALES, raw.scale) ? raw.scale : null, register: raw.register === null || raw.register === undefined ? null : Math.round(opt(raw.register, -24, 24)),
    octaves: Math.round(num(raw.octaves, d.octaves, 1, 4)), pitch: PITCH_MODES.some(p => p[0] === raw.pitch) ? raw.pitch : 'rayon',
    volume: num(raw.volume, d.volume, 0, 1), space: num(raw.space, d.space, 0, 1), beats: Math.round(num(raw.beats, 0, 0, 64)), passages: raw.passages !== false, pad: !!raw.pad,
  };
  // v3.0–3.2 stored on:false by default even when nobody had switched the figure off: only explicit choices survive
  if (raw.v === 2 && typeof raw.on === 'boolean') s.on = raw.on; else if (raw.on === true) s.on = true;
  if (raw.v !== 2) { s.seed = null; s.family = null; s.scale = null; s.beats = 0; } // older automatic draws become content-derived
  return s;
}
export const ensureSound = layer => layer.sound || (layer.sound = defaultSound());

export function createOrchestra({ getLayers, positions, objects, getSky, onState = () => {} }) {
  const engine = new SoundEngine();
  const master = { on: false, tempo: 72, volume: .65, reading: 'trace', scale: 'pentatonic', root: 50, follow: true, max: 6 };
  const voices = new Map(); // layer.id → runtime
  const preview = { id: 'pap-preview', genome: makeGenome(1, 0), volume: .8, character: 'melodic', texture: 'notes', pad: { smooth: 1, spread: .6, freeze: false } };
  let timer = 0, lastT = null, t0 = 0, lastStrum = 0, stats = { triggers: 0, passages: 0, strums: 0 };
  const v = new THREE.Vector3(), cd = new THREE.Vector3(), up = new THREE.Vector3(), right = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), gazeRight = new THREE.Vector3();
  const star = i => new THREE.Vector3(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);

  /** Effective parameters of a layer: its own choices, else the orchestra's, else derived from its content. */
  function params(layer) {
    const s = ensureSound(layer), h = hash(contentKey(layer));
    const register = s.register ?? REGISTERS[(h >>> 7) % REGISTERS.length];
    return { s, h, seed: s.seed ?? h, family: s.family ?? h % FAMILIES.length, scale: s.scale ?? master.scale, root: clamp(master.root + register, 24, 84), register, octaves: s.octaves, pitch: s.pitch };
  }
  const sounds = layer => layer.visible && layer.verts?.length && !layer.active && (master.follow ? layer.sound?.on !== false : layer.sound?.on === true);
  const settingsOf = p => ({ root: p.root, scale: p.scale, octaves: p.octaves, resolution: 'auto', placement: 'gesture' });

  /** Pure: the melody of a formation (Archéophone sequence + what is needed to play it and to show it). */
  function melody(layer, frame = null) {
    const p = params(layer), verts = layer.verts || [];
    const c = new THREE.Vector3(); for (const i of verts) c.add(star(i));
    if (!verts.length || !c.lengthSq()) return { p, seq: null, notes: [], centre: c, path: [] };
    c.normalize();
    const dist = i => Math.acos(clamp(star(i).dot(c), -1, 1)), rmax = Math.max(1e-6, ...verts.map(dist));
    const Vs = verts.map(i => objects[i].V), vmin = Math.min(...Vs), vmax = Math.max(...Vs);
    const rOf = i => { const o = objects[i]; return p.pitch === 'eclat' ? (vmax > vmin ? (o.V - vmin) / (vmax - vmin) : .5) : p.pitch === 'couleur' ? 1 - clamp(((o.bv ?? .6) + .3) / 2.1) : dist(i) / rmax; };
    const accentOf = i => clamp(1.15 - (objects[i].V + 1.5) / 8, .35, 1.1);
    const settings = settingsOf(p), reading = layer.edges?.length ? master.reading : (master.reading.startsWith('trace') ? 'crayon' : master.reading); // no edges: stars only
    const notes = verts.map(i => ({ i, midi: degreeMidi(radiusDegree(clamp(rOf(i)), settings), settings), accent: accentOf(i) }));
    const tempo = master.tempo;
    if (reading === 'trace' || reading === 'traceGlisse') {
      // walk the edges in drawing order; a new chain starts where an edge does not continue the previous one
      const samples = []; let s = 0, prevEnd = -1;
      for (const [i, j] of layer.edges) {
        const a = star(i), b = star(j), ang = a.angleTo(b), n = Math.max(2, Math.ceil(ang / D));
        const ra = rOf(i), rb = rOf(j), aa = accentOf(i), ab = accentOf(j), sa = Math.sin(ang) || 1;
        for (let k = (prevEnd === i ? 1 : 0); k <= n; k++) {
          const t = k / n, q = ang > 1e-6 ? a.clone().multiplyScalar(Math.sin((1 - t) * ang) / sa).addScaledVector(b, Math.sin(t * ang) / sa) : a.clone();
          const r = p.pitch === 'rayon' ? Math.acos(clamp(q.clone().normalize().dot(c), -1, 1)) / rmax : ra + (rb - ra) * t;
          samples.push({ s: s + t * ang, r: clamp(r), a: aa + (ab - aa) * t, q: q.normalize(), star: k === 0 ? i : k === n ? j : -1 });
        }
        s += ang; prevEnd = j;
      }
      const edgeMean = s / Math.max(1, layer.edges.length);
      const S = Math.max(1e-6, reading === 'trace' ? s + edgeMean : s); // tracé: the last star keeps a mean edge length
      const beats = layer.sound?.beats || clamp(Math.round(S / D / 5), 4, 32);
      let seq;
      if (reading === 'trace') {
        const visits = samples.filter(x => x.star >= 0);
        const pts = visits.map(x => ({ phase: x.s / S, r: clamp(rOf(x.star)), i: x.star }));
        seq = buildSequence(pointsToRaw(pts), beats * 60 / tempo, settings, tempo, true);
        seq.events.forEach((e, k) => { const vi = visits[k]; if (vi) { e.star = vi.star; e.accent = accentOf(vi.star); } });
      } else {
        seq = buildSequence(samples.map(x => ({ t: x.s / S, r: x.r })), beats * 60 / tempo, settings, tempo, false);
        const accents = samples.map(x => ({ t: x.s / S, r: x.a }));
        for (const e of seq.events) e.accent = interpolateRadius(accents, e.step / seq.steps);
      }
      const path = samples.map(x => ({ t: x.s / S, q: x.q }));
      if (reading === 'trace' && path.length) path.push({ t: 1, q: path[path.length - 1].q });
      return { p, seq, notes, centre: c, path, reading };
    }
    // crayon: angle around the centre, from the celestial pole (fixed) or from the zenith (turns with the sky)
    const m = reading === 'crayonCiel' && frame ? frame : null;
    const cc = c.clone(); if (m) cc.applyMatrix4(m);
    up.copy(Y).addScaledVector(cc, -cc.y); if (up.lengthSq() < 1e-8) up.set(0, 0, -1); up.normalize(); right.crossVectors(up, cc);
    const pts = verts.map((i, k) => { const q = star(i); if (m) q.applyMatrix4(m); const off = q.sub(cc); return { phase: ((Math.atan2(off.dot(right), off.dot(up)) / (2 * Math.PI)) % 1 + 1) % 1, r: clamp(rOf(i)), i, a: notes[k].accent }; });
    const beats = layer.sound?.beats || clamp(verts.length * 2, 4, 32);
    const raw = pointsToRaw(pts), seq = buildSequence(raw, beats * 60 / tempo, settings, tempo, true);
    const byPhase = [...pts].sort((x, y) => x.phase - y.phase);
    seq.events.forEach((e, k) => { e.accent = byPhase[k]?.a ?? .8; e.star = byPhase[k]?.i; });
    return { p, seq, notes, centre: c, path: byPhase.map(x => ({ t: x.phase, q: star(x.i), star: x.i })), reading };
  }

  const signature = (layer, stamp, p) => [stamp, master.reading, master.tempo, (layer.edgeIds || []).join(';'), layer.verts.join(','), p.scale, p.root, p.octaves, p.pitch, layer.sound?.beats].join('|');
  function genomeOf(p, space) { const g = makeGenome(p.seed, p.family); g.space = space; return g; }
  function runtime(layer, sky) {
    let rt = voices.get(layer.id);
    const p = params(layer), sig = signature(layer, sky.stamp, p);
    if (!rt) { rt = { strate: { id: 'pap-' + layer.id, genome: null, volume: 0, character: 'melodic', texture: 'notes', pad: { smooth: 1.4, spread: .6, freeze: false } }, sig: '', sched: 0, gsig: '' }; voices.set(layer.id, rt); }
    if (rt.sig !== sig || master.reading === 'crayonCiel') {
      const mel = melody(layer, sky.matrix);
      Object.assign(rt, { sig, mel, prev: rt.sig === sig ? rt.prev : null });
    }
    const gsig = p.seed + ':' + p.family;
    if (rt.gsig !== gsig) { rt.strate.genome = genomeOf(p, layer.sound.space); rt.filter0 = rt.strate.genome.filter; rt.gsig = gsig; }
    rt.strate.genome.space = layer.sound.space;
    return rt;
  }
  function drop(id) { const rt = voices.get(id); if (!rt) return; if (engine.ctx) { engine.releasePad(rt.strate.id); engine.removeBus(rt.strate.id); } voices.delete(id); }

  function tick() {
    const c = engine.ctx; if (!c || c.state !== 'running' || !master.on) return;
    const sky = getSky(), now = c.currentTime;
    const dDays = lastT == null ? 0 : sky.tDays - lastT; lastT = sky.tDays;
    const jump = (!!sky.strobo && dDays !== 0) || Math.abs(dDays) > .45, dir = dDays < 0 ? -1 : 1;
    const strum = jump && now - lastStrum > .12; if (strum) lastStrum = now;
    gazeRight.crossVectors(sky.gaze, Y); const gr = gazeRight.length(); if (gr > 1e-3) gazeRight.multiplyScalar(1 / gr);
    // which formations play: displayed ones (or only those switched on), the best looked-at first, at most master.max
    const cands = [];
    for (const layer of getLayers()) {
      if (!sounds(layer)) continue;
      const cen = new THREE.Vector3(); for (const i of layer.verts) cen.add(star(i)); if (!cen.lengthSq()) continue;
      cen.normalize().applyMatrix4(sky.matrix);
      cands.push({ layer, cen, look: .3 + .7 * (1 + cen.dot(sky.gaze)) / 2 });
    }
    cands.sort((a, b) => b.look - a.look);
    const live = new Set(); let budget = 24;
    for (const { layer, cen, look } of cands.slice(0, master.max)) {
      live.add(layer.id);
      const s = layer.sound || ensureSound(layer), rt = runtime(layer, sky), seq = rt.mel.seq; if (!seq || !seq.events.length) continue;
      cd.copy(cen);
      const alt = Math.asin(clamp(cd.y, -1, 1)) / D;
      const vis = sky.observer ? THREE.MathUtils.smoothstep(alt, -3, 6) : 1;
      rt.strate.volume = s.volume * vis * look / Math.sqrt(Math.max(1, Math.min(cands.length, master.max)) / 2);
      rt.strate.genome.pan = gr > 1e-3 ? clamp(cd.dot(gazeRight) * .85, -.9, .9) : 0;
      rt.strate.genome.filter = rt.filter0 * (sky.observer ? .3 + .7 * Math.pow(clamp(alt / 50), .6) : 1);
      engine.bus(rt.strate); engine.updateBus(rt.strate, vis > .002);
      rt.vis = vis; rt.alt = alt; rt.look = look;
      // Archéophone sequence on the shared clock: cycle = seq.beats, one step = cycle / seq.steps
      const Lc = seq.beats * 60 / master.tempo, stepDur = Lc / seq.steps;
      rt.cycle = Lc;
      const from = Math.max(rt.sched, now + .02), to = now + .14; rt.sched = to;
      if (vis > .02) {
        const k0 = Math.floor((from - t0) / Lc);
        for (let k = k0; k <= k0 + 1 && budget > 0; k++) for (const e of seq.events) {
          const te = t0 + k * Lc + e.step * stepDur;
          if (te < from || te >= to || budget <= 0) continue;
          engine.trigger(rt.strate, e.midi, te, Math.max(.08, e.length * stepDur * .95), e.accent ?? .8); budget--; stats.triggers++;
          rt.hit = { at: te, t: e.step / seq.steps, star: e.star };
        }
      }
      // passages: a star rising, culminating or setting plays its note (observer mode, continuous time)
      const notes = rt.mel.notes, cur = new Float32Array(notes.length * 2);
      for (let k = 0; k < notes.length; k++) { v.copy(star(notes[k].i)).applyMatrix4(sky.matrix); cur[k * 2] = v.y; cur[k * 2 + 1] = v.x; }
      if (sky.observer && s.passages && rt.prev && rt.prev.length === cur.length && !jump && dDays !== 0) {
        const period = scalePeriod(rt.mel.p.scale);
        for (let k = 0; k < notes.length && budget > 0; k++) {
          const y0 = rt.prev[k * 2], x0 = rt.prev[k * 2 + 1], y1 = cur[k * 2], x1 = cur[k * 2 + 1];
          let midi = null, len = .6;
          if (y0 < 0 && y1 >= 0) midi = notes[k].midi;
          else if (y0 >= 0 && y1 < 0) { midi = notes[k].midi - period; len = .3; }
          else if (y1 > 0 && (dir > 0 ? (x0 > 0 && x1 <= 0) : (x0 < 0 && x1 >= 0))) midi = notes[k].midi + period;
          if (midi != null) { preview.genome = rt.strate.genome; preview.volume = s.volume * look * .9; engine.bus(preview); engine.updateBus(preview); engine.trigger(preview, midi, now + .02, len, notes[k].accent); budget--; stats.passages++; }
        }
      }
      rt.prev = cur;
      if (strum && s.passages && vis > .02) { [...notes].sort((a, b) => a.midi - b.midi).slice(0, 8).forEach((n, k) => engine.trigger(rt.strate, n.midi, now + .02 + k * .03, .35, n.accent)); stats.strums++; }
      if (s.pad && vis > .002) { const pp = [...notes].sort((a, b) => b.accent - a.accent).slice(0, 4).map(x => x.midi); while (pp.length < 4) pp.push(pp[0]); rt.strate.texture = 'pad'; engine.updatePad(rt.strate, { pitches: pp }); rt.padOn = true; }
      else if (rt.padOn) { engine.releasePad(rt.strate.id); rt.padOn = false; rt.strate.texture = 'notes'; }
    }
    for (const id of [...voices.keys()]) if (!live.has(id)) drop(id);
  }

  async function setOn(on) {
    if (on) {
      await engine.init(); engine.setMaster(master.volume);
      master.on = true; t0 = engine.ctx.currentTime; lastT = null;
      clearInterval(timer); timer = setInterval(tick, 25);
    } else {
      master.on = false; clearInterval(timer); timer = 0;
      if (engine.ctx) { engine.hush(); for (const id of [...voices.keys()]) drop(id); }
    }
    onState(master);
    return master.on;
  }
  function previewBus(layer) { const p = params(layer); preview.genome = genomeOf(p, layer.sound?.space ?? .55); preview.volume = Math.max(.35, layer.sound?.volume ?? .7); engine.bus(preview); engine.updateBus(preview); }
  /** Play one star of a layer now (while a constellation is being drawn). */
  function playStar(layer, index) {
    if (!master.on || !engine.ctx) return null;
    const tmp = { ...layer, verts: layer.verts.includes(index) ? layer.verts : [...layer.verts, index] };
    const n = melody(tmp).notes.find(x => x.i === index); if (!n) return null;
    previewBus(layer); engine.trigger(preview, n.midi, engine.ctx.currentTime + .02, .7, n.accent);
    return n.midi;
  }
  /** Play the formation's melody once, now (finishing a drawing, auditioning in the editor). */
  function audition(layer) {
    if (!master.on || !engine.ctx || !layer.verts?.length) return [];
    const { seq } = melody(layer); if (!seq) return [];
    previewBus(layer);
    const Lc = Math.min(seq.beats * 60 / master.tempo, 8), stepDur = Lc / seq.steps, at = engine.ctx.currentTime + .05;
    for (const e of seq.events) engine.trigger(preview, e.midi, at + e.step * stepDur, Math.max(.08, e.length * stepDur * .95), e.accent ?? .8);
    return seq.events.map(e => e.midi);
  }
  return {
    master, engine, setOn, playStar, audition, tick, melody, sounds,
    setTempo(bpm) { master.tempo = clamp(+bpm || 72, 20, 240); onState(master); },
    setVolume(x) { master.volume = clamp(+x, 0, 1); engine.setMaster(master.volume); onState(master); },
    setReading(r) { if (READINGS.some(x => x[0] === r)) master.reading = r; onState(master); },
    setScale(sc) { if (Object.hasOwn(SCALES, sc)) master.scale = sc; onState(master); },
    setRoot(m) { master.root = clamp(Math.round(+m) || 50, 33, 72); onState(master); },
    setFollow(f) { master.follow = !!f; onState(master); },
    vary(layer) { ensureSound(layer).seed = newSeed(); },
    /** Melody as note names (events in order) — what the editor shows. */
    notesOf(layer) { const m = melody(layer); return m.seq ? m.seq.events.map(e => e.midi) : []; },
    sounding() { return getLayers().filter(sounds).length; },
    /** Playheads for the overlay: where each sounding formation is in its cycle (base-frame unit vector). */
    playheads() {
      if (!master.on || !engine.ctx) return [];
      const now = engine.ctx.currentTime, out = [];
      for (const [id, rt] of voices) {
        if (!rt.mel?.path?.length || !rt.cycle || !(rt.vis > .02)) continue;
        const ph = (((now - t0) / rt.cycle) % 1 + 1) % 1, path = rt.mel.path;
        let q;
        if (rt.mel.reading.startsWith('trace')) { let k = 1; while (k < path.length - 1 && path[k].t < ph) k++; const a = path[k - 1], b = path[k], f = clamp((ph - a.t) / Math.max(1e-6, b.t - a.t)); q = a.q.clone().lerp(b.q, f).normalize(); }
        else { let k = path.length - 1; for (let j = 0; j < path.length; j++) if (path[j].t <= ph) k = j; q = path[k].q.clone(); }
        const pulse = rt.hit && now - rt.hit.at >= 0 && now - rt.hit.at < .25 ? 1 - (now - rt.hit.at) / .25 : 0;
        out.push({ id: id, q, pulse, level: rt.vis * (rt.look ?? 1) });
      }
      return out;
    },
    debug() { return { on: master.on, state: engine.ctx?.state || 'none', reading: master.reading, voices: [...voices.entries()].map(([id, rt]) => ({ id, vis: +(rt.vis ?? 0).toFixed(3), alt: +(rt.alt ?? 0).toFixed(1), level: engine.level(rt.strate.id), events: rt.mel?.seq?.events.length || 0, notes: rt.mel?.notes.length || 0 })), stats: { ...stats }, active: engine.activeVoices }; },
  };
}
