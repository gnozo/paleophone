import { FIGURES, MESOPOTAMIA, COLLECTIONS, STYLES } from '../data/figures.js';
import { exportPaleo, importPaleo, downloadJSON } from './paleo.js';
import { SCALES, FAMILIES, PITCH_MODES, ensureSound, cleanSound, noteName } from '../audio/orchestra.js';
const REGISTER_OPTS = [['', 'auto (d’après la figure)'], ['-24', '−2 octaves'], ['-12', '−1 octave'], ['0', 'registre de l’orchestre'], ['12', '+1 octave'], ['24', '+2 octaves']];

// Formations: layer store + editor state machine + panel rendering.
// A layer references stars by catalogue id; indices are resolved against the loaded catalogue.
export function createFormations({ objects, byId, $, onChange, view, catalogVersion, getScene, getView, notify, orchestra, nameOf = i => objects[i].name }) {
  const layers = [];
  let openEd = null;      // id of the layer whose sound editor is open
  let active = null;      // layer being drawn
  let anchor = -1;        // index of the current pen position
  let seq = 1;
  const search = $('figSearch'), figList = $('figList'), userList = $('userList');
  const editor = $('editor'), step = $('editorStep'), nameInput = $('editorName');
  const traceButtons = [$('trace'), $('newTrace')];

  const resolve = layer => {
    layer.edges = []; layer.unresolved = []; layer.verts = [];
    layer.edgeIds = layer.edgeIds || [];
    for (const [a, b] of layer.edgeIds) {
      const i = byId.get(a), j = byId.get(b);
      if (i === undefined) layer.unresolved.push(a);
      if (j === undefined) layer.unresolved.push(b);
      if (i !== undefined && j !== undefined && i !== j) layer.edges.push([i, j]);
    }
    const explicit = layer.memberIds || [];
    for (const id of explicit) { const i = byId.get(id); if (i === undefined) layer.unresolved.push(id); else layer.verts.push(i); }
    for (const [i, j] of layer.edges) { layer.verts.push(i, j); }
    layer.verts = [...new Set(layer.verts)];
    layer.unresolved = [...new Set(layer.unresolved)];
    layer.vertexIds = [...new Set([...explicit, ...layer.edgeIds.flat()])];
  };
  const members = () => { const s = new Set(); for (const l of layers) if (l.visible) for (const i of l.verts) s.add(i); return s; };
  const editorial = [
    ...FIGURES.map(f => ({ ...f, edgeIds: f.chains.flatMap(c => c.slice(1).map((id, k) => [c[k], id])), memberIds: [] })),
    ...MESOPOTAMIA.map(f => {
      const chains = [...(f.chains || []), ...((f.mirror && FIGURES.find(x => x.key === f.mirror)?.chains) || [])];
      return { ...f, edgeIds: chains.flatMap(c => c.slice(1).map((id, k) => [c[k], id])), memberIds: f.vertices, label: f.short, tone: 'meso', edgeStatus: chains.length ? 'arêtes : tracé moderne transposé, non attesté' : '' };
    }),
  ];
  const collectionSel = $('figCollection');

  function changed(reason) { renderPanel(); onChange(reason); }

  function setStep(text) { step.textContent = text; $('status').textContent = text; }

  function start() {
    if (active) return;
    active = { id: 'user-' + Date.now().toString(36) + '-' + (seq++), type: 'user', title: 'Tracé ' + seq, style: 'plein', visible: true, edgeIds: [], edges: [], verts: [], vertexIds: [], unresolved: [], active: true, status: 'figure personnelle' };
    active.sound = ensureSound(active); // a new constellation is an instrument: its melody is computed from what is drawn
    syncEditorSound();
    layers.push(active); anchor = -1;
    nameInput.value = active.title;
    editor.hidden = false; document.body.dataset.drawing = 'true';
    traceButtons.forEach(b => { b.setAttribute('aria-pressed', 'true'); b.textContent = 'Terminer'; });
    setStep('1 · Choisissez la première étoile.');
    changed('draw-start');
  }
  function stop() {
    if (!active) return;
    active.title = nameInput.value.trim() || active.title;
    active.active = false;
    if (!active.edges.length) layers.splice(layers.indexOf(active), 1);
    const done = active; active = null; anchor = -1;
    if (done.edges.length && isOn(done)) setTimeout(() => orchestra?.audition(done), 120); // the finished drawing plays its melody once
    editor.hidden = true; document.body.dataset.drawing = 'false';
    traceButtons.forEach(b => { b.setAttribute('aria-pressed', 'false'); b.textContent = 'Tracer'; });
    setStep(done.edges.length ? `${done.title} · ${done.edges.length} arête${done.edges.length > 1 ? 's' : ''} enregistrée${done.edges.length > 1 ? 's' : ''}.` : 'Tracé abandonné (aucune arête).');
    changed('draw-stop');
  }
  function undo() {
    if (!active) return;
    const last = active.edgeIds.pop();
    if (last) { anchor = byId.get(last[0]) ?? -1; resolve(active); setStep('Dernière arête retirée.'); }
    else { anchor = -1; setStep('Rien à annuler. Choisissez la première étoile.'); }
    changed('draw-undo');
  }
  function newChain() { if (!active) return; anchor = -1; setStep('Nouvelle ligne · choisissez son premier point.'); changed('draw-lift'); }
  function hit(i) {
    if (!active) return false;
    if (i < 0) { setStep('Aucune étoile sous le pointeur. Rapprochez-vous ou zoomez.'); return false; }
    const o = objects[i];
    if (o.band === 4) { setStep('Les planètes ne font pas partie des tracés.'); return false; }
    if (anchor === i) { setStep(nameOf(i) + ' est déjà le point de départ.'); return false; }
    if (anchor >= 0) {
      const a = objects[anchor].id, b = o.id;
      if (!active.edgeIds.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) active.edgeIds.push([a, b]);
      resolve(active);
      setStep(`${nameOf(anchor)} → ${nameOf(i)} · ${active.edges.length} arête${active.edges.length > 1 ? 's' : ''}. Étoile suivante, ou « Nouvelle ligne ».`);
    } else setStep(`Départ : ${nameOf(i)}. Choisissez la deuxième étoile.`);
    anchor = i;
    if (isOn(active)) orchestra?.playStar(active, i);
    changed('draw-edge');
    return true;
  }

  function addEditorialSilent(key) {
    const f = editorial.find(x => x.key === key);
    let layer = layers.find(l => l.key === key);
    if (layer) return layer;
    layer = { id: 'fig-' + key, key, type: 'editorial', title: f.title, label: f.label, tone: f.tone, zodiac: !!f.zodiac, style: 'plein', visible: true, edgeIds: f.edgeIds.slice(), memberIds: f.memberIds.slice(), collection: f.collection, status: f.status, source: f.source || 'Paléophone, tracé éditorial simplifié (2026) ; identifications HYG v4.1 / HIP', note: f.note };
    resolve(layer); layers.push(layer); return layer;
  }
  function addEditorial(key, { center = false } = {}) {
    const f = editorial.find(x => x.key === key);
    let layer = layers.find(l => l.key === key);
    if (!layer) {
      layer = { id: 'fig-' + key, key, type: 'editorial', title: f.title, label: f.label, tone: f.tone, zodiac: !!f.zodiac, style: 'plein', visible: true, edgeIds: f.edgeIds.slice(), memberIds: f.memberIds.slice(), collection: f.collection, status: f.status, source: f.source || 'Paléophone, tracé éditorial simplifié (2026) ; identifications HYG v4.1 / HIP', note: f.note };
      resolve(layer); layers.push(layer);
    } else layer.visible = true;
    if (center) view(...f.view);
    changed('layer-add');
    return layer;
  }
  function toggle(layer) { layer.visible = !layer.visible; changed('layer-toggle'); }
  function remove(layer) {
    if (layer === active) stop();
    const k = layers.indexOf(layer); if (k < 0) return;
    layers.splice(k, 1); changed('layer-remove');
    notify(`« ${layer.title} » retiré.`, { label: 'Annuler', action: () => { layers.splice(Math.min(k, layers.length), 0, layer); changed('layer-restore'); } });
  }
  function cycleStyle(layer) { layer.style = STYLES[(STYLES.indexOf(layer.style) + 1) % STYLES.length]; changed('layer-style'); }

  // ----- panel -----
  const styleGlyph = { plein: '━', tirets: '╍', pointillé: '┄' };
  function row({ title, meta, visible, style, onToggle, onStyle, onCenter, onRemove, onRename, warn, noStyle, sound }) {
    const li = document.createElement('li'); li.className = 'layerRow' + (visible ? ' on' : '');
    const eye = document.createElement('button'); eye.type = 'button'; eye.className = 'eye'; eye.setAttribute('aria-pressed', String(visible)); eye.setAttribute('aria-label', (visible ? 'Masquer ' : 'Afficher ') + title); eye.textContent = visible ? '●' : '○'; eye.addEventListener('click', onToggle);
    const body = document.createElement('div'); body.className = 'layerBody';
    if (onRename) {
      const inp = document.createElement('input'); inp.className = 'rename'; inp.value = title; inp.maxLength = 60; inp.setAttribute('aria-label', 'Nom du tracé');
      inp.addEventListener('change', () => onRename(inp.value.trim() || title)); body.append(inp);
    } else { const t = document.createElement('div'); t.className = 'layerTitle'; t.textContent = title; body.append(t); }
    const m = document.createElement('div'); m.className = 'layerMeta'; m.textContent = meta; body.append(m);
    if (warn) { const w = document.createElement('div'); w.className = 'layerWarn'; w.textContent = warn; body.append(w); }
    const tools = document.createElement('div'); tools.className = 'layerTools';
    if (sound) {
      const sw = document.createElement('button'); sw.type = 'button'; sw.className = 'soundBtn'; sw.setAttribute('aria-pressed', String(sound.on)); sw.title = sound.on ? 'Son : on — couper cette formation' : 'Son : off — faire jouer cette formation (Archéophone)'; sw.setAttribute('aria-label', (sound.on ? 'Couper le son de ' : 'Faire sonner ') + title); sw.textContent = '♪'; sw.addEventListener('click', sound.onSwitch);
      const ed = document.createElement('button'); ed.type = 'button'; ed.className = 'soundEdBtn'; ed.setAttribute('aria-expanded', String(sound.open)); ed.title = 'Éditeur de son'; ed.setAttribute('aria-label', 'Éditeur de son de ' + title); ed.textContent = '✎'; ed.addEventListener('click', sound.onEdit);
      tools.append(sw, ed);
    }
    if (!noStyle) { const st = document.createElement('button'); st.type = 'button'; st.className = 'styleBtn'; st.title = 'Style du trait : ' + style; st.setAttribute('aria-label', 'Style du trait : ' + style); st.textContent = styleGlyph[style]; st.addEventListener('click', onStyle); tools.append(st); }
    if (onCenter) { const c = document.createElement('button'); c.type = 'button'; c.className = 'centerBtn'; c.title = 'Centrer la vue'; c.setAttribute('aria-label', 'Centrer la vue sur ' + title); c.textContent = '◎'; c.addEventListener('click', onCenter); tools.append(c); }
    if (onRemove) { const x = document.createElement('button'); x.type = 'button'; x.className = 'removeBtn'; x.title = 'Retirer'; x.setAttribute('aria-label', 'Retirer ' + title); x.textContent = '×'; x.addEventListener('click', onRemove); tools.append(x); }
    li.append(eye, body, tools);
    return li;
  }
  function setCollection(coll, on) {
    for (const f of editorial) {
      if (f.collection !== coll) continue;
      const layer = layers.find(l => l.key === f.key);
      if (on) { if (!layer) { const l = addEditorialSilent(f.key); l.visible = true; } else layer.visible = true; }
      else if (layer) layer.visible = false;
    }
    changed('collection-toggle');
  }
  function collectionState(coll) { const fs = editorial.filter(f => f.collection === coll); const on = fs.filter(f => layers.find(l => l.key === f.key && l.visible)).length; return { on, total: fs.length }; }
  function renderToggles() {
    const box = $('collToggles'); if (!box) return;
    box.replaceChildren();
    for (const [coll, label] of Object.entries(COLLECTIONS)) {
      const st = collectionState(coll);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'collToggle' + (coll === 'mesopotamie' ? ' meso' : '');
      const all = st.on === st.total && st.total > 0;
      b.setAttribute('aria-pressed', String(all));
      b.textContent = `${label.split(' · ')[0]} · ${st.on}/${st.total}`;
      b.title = all ? 'Tout masquer' : 'Tout afficher';
      b.addEventListener('click', () => setCollection(coll, !all));
      box.append(b);
    }
  }
  function renderPanel() {
    renderToggles();
    const q = (search.value || '').trim().toLowerCase();
    const coll = collectionSel ? collectionSel.value : 'all';
    figList.replaceChildren();
    const retro = getScene().year !== 'now';
    let lastColl = null;
    for (const f of editorial) {
      if (coll !== 'all' && f.collection !== coll) continue;
      if (q && !(f.title + ' ' + (f.status || '')).toLowerCase().includes(q)) continue;
      if (coll === 'all' && f.collection !== lastColl) { lastColl = f.collection; const h = document.createElement('li'); h.className = 'collHead'; h.textContent = COLLECTIONS[f.collection] || f.collection; figList.append(h); }
      const layer = layers.find(l => l.key === f.key);
      const visible = !!(layer && layer.visible);
      const n = f.collection === 'mesopotamie' ? `${f.memberIds.length} étoile${f.memberIds.length > 1 ? 's' : ''}${f.edgeIds.length ? ' · ' + f.edgeStatus : ', sans arête'}` : `${f.edgeIds.length} arêtes`;
      figList.append(row({
        title: f.title, visible, style: layer ? layer.style : 'plein', noStyle: !f.edgeIds.length,
        meta: `${f.zodiac ? 'zodiaque · ' : ''}${f.status} · ${n}` + (retro && f.collection === 'actuel' ? ' · rétrospectif' : ''),
        onToggle: () => layer ? toggle(layer) : addEditorial(f.key),
        onStyle: () => cycleStyle(layer || addEditorial(f.key)),
        onCenter: () => { if (!layer) addEditorial(f.key); view(...f.view); },
        sound: { on: !!layer && layer.visible && isOn(layer), open: !!layer && openEd === layer.id, onSwitch: () => layer ? soundSwitch(layer) : soundSwitch(addEditorial(f.key), true), onEdit: () => toggleEd(layer || addEditorial(f.key)) },
      }));
      if (layer && openEd === layer.id) figList.append(soundEditor(layer));
    }
    userList.replaceChildren();
    const users = layers.filter(l => l.type === 'user' || (l.type === 'editorial' && !l.key));
    for (const l of users) {
      userList.append(row({
        title: l.title, visible: l.visible, style: l.style,
        meta: (l === active ? 'en cours · ' : '') + `${l.edges.length} arête${l.edges.length > 1 ? 's' : ''}` + (l.source ? ' · ' + l.source : ''),
        warn: l.unresolved?.length ? `${l.unresolved.length} étoile(s) non résolue(s) : ${l.unresolved.slice(0, 3).join(', ')}${l.unresolved.length > 3 ? '…' : ''}` : '',
        onToggle: () => toggle(l), onStyle: () => cycleStyle(l), onRemove: () => remove(l),
        onRename: v => { l.title = v; if (l === active) nameInput.value = v; changed('layer-rename'); },
        sound: { on: l.visible && isOn(l), open: openEd === l.id, onSwitch: () => soundSwitch(l), onEdit: () => toggleEd(l) },
      }));
      if (openEd === l.id) userList.append(soundEditor(l));
    }
    $('userEmpty').hidden = users.length > 0;
    const vis = layers.filter(l => l.visible).length;
    $('layerCount').textContent = `${vis} / ${layers.length}`;
  }

  // ----- sound (Archéophone strate per formation) -----
  function isOn(layer) { return orchestra ? (orchestra.master.follow ? layer.sound?.on !== false : layer.sound?.on === true) : false; }
  async function soundSwitch(layer, force) {
    const s = ensureSound(layer); s.on = force ?? (!layer.visible ? true : !isOn(layer));
    if (s.on) {
      layer.visible = true;
      try { if (orchestra && !orchestra.master.on) await orchestra.setOn(true); } catch (err) { s.on = false; notify('Son indisponible : ' + err.message); }
      if (s.on) orchestra?.audition(layer);
    }
    syncEditorSound(); changed('sound');
  }
  function toggleEd(layer) { ensureSound(layer); openEd = openEd === layer.id ? null : layer.id; renderPanel(); }
  function soundTouched(rerender) { if (rerender) renderPanel(); onChange('sound'); }
  function fillScales(sel, value, autoLabel) {
    const groups = new Map();
    if (autoLabel) { const o = document.createElement('option'); o.value = ''; o.textContent = autoLabel; sel.append(o); }
    for (const [key, sc] of Object.entries(SCALES)) { if (!groups.has(sc.group)) { const g = document.createElement('optgroup'); g.label = sc.group; groups.set(sc.group, g); sel.append(g); } const o = document.createElement('option'); o.value = key; o.textContent = sc.name; groups.get(sc.group).append(o); }
    sel.value = value ?? '';
  }
  function fillFamilies(sel, value) { { const o = document.createElement('option'); o.value = ''; o.textContent = 'auto (d’après la figure)'; sel.append(o); } FAMILIES.forEach((f, k) => { const o = document.createElement('option'); o.value = k; o.textContent = `${f.name} · ${f.category.toLowerCase()}`; sel.append(o); }); sel.value = value === null || value === undefined ? '' : String(value); }
  function soundEditor(layer) {
    const s = ensureSound(layer), li = document.createElement('li'); li.className = 'soundEd';
    const field = (label, control, out) => { const w = document.createElement('label'); w.className = 'sedField'; const t = document.createElement('span'); t.textContent = label; w.append(t, control); if (out) w.append(out); return w; };
    const range = (label, key, min, max, step, fmt) => { const inp = document.createElement('input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = s[key]; const out = document.createElement('output'); out.textContent = fmt(s[key]); inp.addEventListener('input', () => { s[key] = +inp.value; out.textContent = fmt(s[key]); soundTouched(false); }); return field(label, inp, out); };
    const check = (label, key, title) => { const w = document.createElement('label'); w.className = 'sedCheck'; w.title = title; const inp = document.createElement('input'); inp.type = 'checkbox'; inp.checked = !!s[key]; inp.addEventListener('change', () => { s[key] = inp.checked; soundTouched(false); }); const t = document.createElement('span'); t.textContent = label; w.append(inp, t); return w; };
    const head = document.createElement('div'); head.className = 'sedHead';
    const on = isOn(layer);
    const sw = document.createElement('button'); sw.type = 'button'; sw.className = 'small'; sw.setAttribute('aria-pressed', String(on)); sw.textContent = on ? '♪ son : on' : '♪ son : off'; sw.addEventListener('click', () => soundSwitch(layer));
    const listen = document.createElement('button'); listen.type = 'button'; listen.className = 'small'; listen.textContent = 'Écouter'; listen.title = 'Jouer une fois la mélodie de la figure';
    listen.addEventListener('click', async () => { try { if (orchestra && !orchestra.master.on) await orchestra.setOn(true); orchestra?.audition(layer); } catch (err) { notify('Son indisponible : ' + err.message); } });
    const vary = document.createElement('button'); vary.type = 'button'; vary.className = 'small'; vary.textContent = 'Varier le timbre'; vary.title = 'Tirer une autre matière (nouvelle graine) ; la mélodie ne change pas';
    vary.addEventListener('click', () => { orchestra?.vary(layer); orchestra?.audition(layer); soundTouched(false); });
    const reset = document.createElement('button'); reset.type = 'button'; reset.className = 'small'; reset.textContent = 'Réglages d’origine'; reset.title = 'Revenir à la mélodie et au timbre calculés d’après la figure';
    reset.addEventListener('click', () => { const keep = s.on; Object.assign(s, { seed: null, family: null, scale: null, register: null, octaves: 2, pitch: 'rayon', beats: 0, volume: .7, space: .55, passages: true, pad: false }); if (keep === undefined) delete s.on; orchestra?.audition(layer); soundTouched(true); });
    head.append(sw, listen, vary, reset);
    const opt = (sel, value, key, parse) => sel.addEventListener('change', () => { s[key] = sel.value === '' ? null : parse(sel.value); describe(); orchestra?.audition(layer); soundTouched(false); });
    const fam = document.createElement('select'); fam.setAttribute('aria-label', 'Matière'); fillFamilies(fam, s.family); opt(fam, s.family, 'family', Number);
    const sc = document.createElement('select'); sc.setAttribute('aria-label', 'Gamme'); fillScales(sc, s.scale, '— gamme de l’orchestre —'); opt(sc, s.scale, 'scale', String);
    const reg = document.createElement('select'); reg.setAttribute('aria-label', 'Registre'); for (const [k, t] of REGISTER_OPTS) { const o = document.createElement('option'); o.value = k; o.textContent = t; reg.append(o); } reg.value = s.register === null || s.register === undefined ? '' : String(s.register); opt(reg, s.register, 'register', Number);
    const doc = document.createElement('p'); doc.className = 'muted tiny sedDoc';
    const notesLine = document.createElement('p'); notesLine.className = 'tiny sedNotes';
    const describe = () => {
      const m = orchestra?.melody(layer), sk = m?.p.scale || s.scale || 'pentatonic';
      doc.textContent = `${SCALES[sk].name} — ${SCALES[sk].doc || ''}`;
      if (!m || !m.seq) { notesLine.textContent = 'Aucune étoile résolue.'; return; }
      const ev = m.seq.events, names = ev.slice(0, 32).map(e => noteName(e.midi)).join(' ');
      notesLine.textContent = `Mélodie (${({ trace: 'tracé', traceGlisse: 'tracé continu', crayon: 'crayon', crayonCiel: 'crayon tournant' })[m.reading]}, ${m.seq.beats} temps, ${ev.length} notes, ${FAMILIES[m.p.family].name}) : ${names}${ev.length > 32 ? ' …' : ''}`;
    };
    const pm = document.createElement('select'); pm.setAttribute('aria-label', 'Hauteur des notes'); for (const [k, t] of PITCH_MODES) { const o = document.createElement('option'); o.value = k; o.textContent = t; pm.append(o); } pm.value = s.pitch;
    pm.addEventListener('change', () => { s.pitch = pm.value; describe(); orchestra?.audition(layer); soundTouched(false); });
    const oct = range('Étendue', 'octaves', 1, 4, 1, v => `${v} période${v > 1 ? 's' : ''}`); oct.querySelector('input').addEventListener('change', () => { describe(); orchestra?.audition(layer); });
    const beats = range('Cycle', 'beats', 0, 32, 1, v => v ? `${v} temps` : 'd’après le tracé'); beats.querySelector('input').addEventListener('change', () => { describe(); });
    const plays = document.createElement('div'); plays.className = 'sedChecks';
    plays.append(check('passages', 'passages', 'Chaque étoile sonne aussi à son lever, à sa culmination (une période plus haut) et à son coucher (une période plus bas). En temps rapide : arpèges, puis rythme ; en stroboscope : un accord par saut.'),
      check('nappe', 'pad', 'Accord tenu sur les quatre étoiles les plus brillantes (pad Archéophone).'));
    li.append(head, notesLine, field('Matière', fam), field('Gamme', sc), doc, field('Registre', reg), field('Hauteur ←', pm), oct, beats, plays,
      range('Volume', 'volume', 0, 1, .01, v => `${Math.round(v * 100)} %`), range('Espace', 'space', 0, 1, .01, v => `${Math.round(v * 100)} %`));
    const note = document.createElement('p'); note.className = 'muted tiny'; note.textContent = 'La mélodie est calculée par le séquenceur d’Archéophone à partir du dessin (lecture choisie dans « Orchestre ») : même figure, même mélodie. Convention Paléophone : associer des notes aux étoiles n’est attesté dans aucune des traditions citées. Le ciel module le son : muet sous l’horizon, plus sourd près de l’horizon, plein volume quand on regarde la figure, 30 % dos tourné.'; li.append(note);
    describe();
    return li;
  }
  // creation bar: the sound switch sits next to the name while a constellation is being drawn
  const edSound = $('edSound'), edFamily = $('edFamily'), edScale = $('edScale'), edMore = $('edMore');
  function syncEditorSound() { if (!active || !edSound) return; const s = ensureSound(active), on = isOn(active); edSound.setAttribute('aria-pressed', String(on)); edSound.textContent = on ? '♪ son : on' : '♪ son : off'; edFamily.value = s.family === null || s.family === undefined ? '' : String(s.family); edScale.value = s.scale ?? ''; edFamily.disabled = edScale.disabled = !on; edFamily.dispatchEvent(new Event('sync')); edScale.dispatchEvent(new Event('sync')); }
  if (edSound) {
    fillFamilies(edFamily, null); fillScales(edScale, null, '— gamme de l’orchestre —');
    edSound.addEventListener('click', () => { if (active) soundSwitch(active); });
    edFamily.addEventListener('change', () => { if (!active) return; ensureSound(active).family = edFamily.value === '' ? null : +edFamily.value; orchestra?.audition(active); soundTouched(true); });
    edScale.addEventListener('change', () => { if (!active) return; ensureSound(active).scale = edScale.value || null; orchestra?.audition(active); soundTouched(true); });
    edMore.addEventListener('click', () => { if (!active) return; openEd = active.id; document.body.dataset.drawer = 'open'; renderPanel(); });
  }

  // ----- persistence -----
  const serialise = () => exportPaleo({ catalogVersion, scene: getScene(), layers: layers.filter(l => l !== active || l.edges.length), userNames: {}, view: getView() });
  function load(doc, { replace = false } = {}) {
    const imported = importPaleo(typeof doc === 'string' ? doc : JSON.stringify(doc));
    if (replace) layers.splice(0, layers.length);
    let n = 0;
    for (const l of imported.layers) {
      if (l.type === 'editorial' && editorial.some(f => 'fig-' + f.key === l.id)) { const key = l.id.slice(4); const lay = addEditorial(key); lay.style = l.style; lay.visible = l.visible; const snd = cleanSound(l.sound); if (snd) lay.sound = snd; continue; }
      if (layers.some(x => x.id === l.id)) l.id += '-' + Date.now().toString(36);
      { const snd = cleanSound(l.sound); if (snd) l.sound = snd; else delete l.sound; }
      l.memberIds = (l.vertexIds || []).filter(id => !l.edgeIds.some(([a, b]) => a === id || b === id));
      resolve(l); layers.push(l); n++;
    }
    changed('import');
    return { count: imported.layers.length, unresolved: layers.reduce((s, l) => s + (l.unresolved?.length || 0), 0) };
  }

  search.addEventListener('input', renderPanel);
  if (collectionSel) collectionSel.addEventListener('change', renderPanel);
  traceButtons.forEach(b => b.addEventListener('click', () => active ? stop() : start()));
  $('finish').addEventListener('click', stop);
  $('undo').addEventListener('click', undo);
  $('newChain').addEventListener('click', newChain);
  nameInput.addEventListener('input', () => { if (active) { active.title = nameInput.value.trim() || active.title; renderPanel(); } });
  $('exportPaleo').addEventListener('click', () => {
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
    downloadJSON(serialise(), `ciel_${stamp}.paleo`);
    notify('Fichier .paleo exporté.');
  });
  $('importFile').addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const r = load(await f.text()); notify(`${r.count} calque(s) importé(s)` + (r.unresolved ? ` · ${r.unresolved} étoile(s) à résoudre` : '')); }
    catch (err) { notify('Import refusé : ' + err.message); }
    e.target.value = '';
  });

  renderPanel();
  return {
    layers, get active() { return active; }, get anchor() { return anchor; }, get drawing() { return !!active; },
    members, hit, start, stop, undo, newChain, addEditorial, resolveAll() { layers.forEach(resolve); renderPanel(); },
    serialise, load, renderPanel, setCollection, soundSwitch, isOn, editorialByKey: key => editorial.find(f => f.key === key),
  };
}
