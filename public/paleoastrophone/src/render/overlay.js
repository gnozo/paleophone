import * as THREE from '../three.module.min.js';
import { visibleRadius } from './photometry.js';
import { toScreen, LIMIT_COS, isPano } from './projection.js';
import { FRAME } from './frame.js';

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
const DASH = { plein: '', tirets: '7 5', pointillé: '1.6 4.2' };

// SVG overlay: figure edges (great-circle arcs, trimmed so they never cover a star), selection marker,
// drawing anchor, candidate highlight, provisional segment and name tags.
export function createOverlay(svg) {
  const defs = el('defs');
  const filter = el('filter', { id: 'softglow', x: '-20%', y: '-20%', width: '140%', height: '140%' });
  filter.append(el('feGaussianBlur', { stdDeviation: 1.5 }));
  defs.append(filter);
  const grad = el('linearGradient', { id: 'iris', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 900, y2: 500 });
  for (const [o, c] of [[0, '#ffffff'], [0.3, '#efe8d4'], [0.55, '#ffffff'], [0.78, '#d8e3ee'], [1, '#ffffff']]) grad.append(el('stop', { offset: o, 'stop-color': c }));
  defs.append(grad);
  const gradMeso = el('linearGradient', { id: 'ochre', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 900, y2: 500 });
  for (const [o, c] of [[0, '#d9b57a'], [0.5, '#f0dcb0'], [1, '#c9a46a']]) gradMeso.append(el('stop', { offset: o, 'stop-color': c }));
  defs.append(gradMeso);
  const gLayers = el('g', { class: 'layers' });
  const gMarks = el('g', { class: 'marks' });
  svg.append(defs, gLayers, gMarks);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Vector3(), fwd = new THREE.Vector3(), clip = new THREE.Vector3();
  let t0 = performance.now();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function project(v, camera, w, h) { return toScreen(v, camera, w, h, [0, 0]); }
  function starXY(positions, i, camera, w, h) {
    q.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]).applyMatrix4(FRAME.matrix);
    if ((!isPano() && q.dot(fwd) <= 0.02) || (FRAME.horizon && q.y < 0)) return null;
    const p = project(q, camera, w, h);
    if (!p || p[0] < -40 || p[1] < -40 || p[0] > w + 40 || p[1] > h + 40) return null;
    return p;
  }
  // Screen polyline of a great-circle arc, clipped to the visible hemisphere, trimmed at both ends.
  function arcPath(positions, i, j, camera, w, h, trimA, trimB) {
    a.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
    b.set(positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
    const angle = a.angleTo(b);
    if (angle < 1e-6 || angle > Math.PI - 1e-4) return '';
    // Straight on screen when both stars are in view (Cheikh, 11/11: curved edges are uncomfortable). A stick figure is a
    // drawing convention, not a geodesic; the great-circle polyline is kept only for edges cut by the horizon or the frame.
    const vis = v => !((!isPano() && v.dot(fwd) < 0.06) || (FRAME.horizon && v.y < 0));
    q.copy(a).applyMatrix4(FRAME.matrix); const pa = vis(q) ? project(q, camera, w, h) : null;
    q.copy(b).applyMatrix4(FRAME.matrix); const pb = vis(q) ? project(q, camera, w, h) : null;
    if (pa && pb && Math.abs(pa[0] - pb[0]) < w * 0.5 && angle < Math.PI / 2) {
      const len = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]); if (len <= trimA + trimB + 0.5) return '';
      const ux = (pb[0] - pa[0]) / len, uy = (pb[1] - pa[1]) / len;
      return `M${(pa[0] + ux * trimA).toFixed(1)} ${(pa[1] + uy * trimA).toFixed(1)}L${(pb[0] - ux * trimB).toFixed(1)} ${(pb[1] - uy * trimB).toFixed(1)}`;
    }
    const steps = Math.max(2, Math.ceil(angle / (Math.PI / 120)));
    const sa = Math.sin(angle);
    const pts = [];
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      q.copy(a).multiplyScalar(Math.sin((1 - t) * angle) / sa).addScaledVector(b, Math.sin(t * angle) / sa).applyMatrix4(FRAME.matrix);
      if ((!isPano() && q.dot(fwd) < 0.06) || (FRAME.horizon && q.y < 0)) { pts.push(null); continue; }
      pts.push(project(q, camera, w, h) || null);
    }
    // trim ends (only when the end star is visible)
    const trim = (arr, len) => {
      let remaining = len;
      while (arr.length >= 2 && remaining > 0 && arr[0] && arr[1]) {
        const d = Math.hypot(arr[1][0] - arr[0][0], arr[1][1] - arr[0][1]);
        if (d <= remaining) { arr.shift(); remaining -= d; }
        else { const f = remaining / d; arr[0] = [arr[0][0] + (arr[1][0] - arr[0][0]) * f, arr[0][1] + (arr[1][1] - arr[0][1]) * f]; remaining = 0; }
      }
    };
    if (pts[0]) trim(pts, trimA);
    if (pts[pts.length - 1]) { pts.reverse(); trim(pts, trimB); pts.reverse(); }
    let d = '', pen = false, prev = null;
    for (const p of pts) {
      if (!p) { pen = false; continue; }
      if (pen && prev && Math.abs(p[0] - prev[0]) > w * 0.5) pen = false; // azimuth wrap in panorama
      prev = p;
      d += (pen ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
      pen = true;
    }
    return d;
  }

  return {
    render({ camera, w, h, layers, positions, photometry, realistic, marker = -1, anchor = -1, candidate = -1, pointer = null, drawing = false, names, ghostPositions = null, horizon = false, sun = null, playheads = [] }) {
      camera.getWorldDirection(fwd);
      grad.setAttribute('x2', w); grad.setAttribute('y2', h); gradMeso.setAttribute('x2', w); gradMeso.setAttribute('y2', h);
      const t = (performance.now() - t0) / 1000;
      if (!reduced) grad.setAttribute('gradientTransform', `translate(${(Math.sin(t / 7) * 0.25 * w).toFixed(1)} 0)`);
      gLayers.replaceChildren();
      const radius = i => visibleRadius(photometry[i * 2], realistic, 1) + 2.5;
      layers.forEach((layer, li) => {
        if (!layer.visible || !layer.edges.length) return;
        const meso = layer.tone === 'meso';
        const g = el('g', { class: 'layer' + (layer.active ? ' active' : '') + (meso ? ' meso' : ''), 'data-style': layer.style });
        if (ghostPositions && layer.type === 'editorial') {
          let gd = '';
          for (const [i, j] of layer.edges) gd += arcPath(ghostPositions, i, j, camera, w, h, 2, 2);
          if (gd) g.append(el('path', { class: 'ghost', d: gd }));
        }
        let d = '';
        for (const [i, j] of layer.edges) d += arcPath(positions, i, j, camera, w, h, radius(i), radius(j));
        if (!d) return;
        const breathe = reduced ? 1 : 0.8 + 0.2 * Math.sin(t / 3.3 + li * 1.7);
        const glowOpacity = (layer.active ? 0.22 : 0.13) * breathe;
        if (meso) {
          // lighter, warm ochre, no glow: these edges are a modern transposition, not an attestation
          g.append(el('path', { class: 'edge', d, 'stroke-width': 0.9, 'stroke-dasharray': DASH[layer.style] || '', stroke: realistic ? 'url(#ochre)' : '#d9b57a', opacity: 0.5 }));
        } else {
          g.append(el('path', { class: 'glow', d, 'stroke-width': 5, opacity: glowOpacity.toFixed(3), filter: 'url(#softglow)' }));
          g.append(el('path', { class: 'edge', d, 'stroke-width': realistic ? 1.1 : 1.25, 'stroke-dasharray': DASH[layer.style] || '', stroke: realistic && layer.iris !== false ? 'url(#iris)' : '#ffffff', opacity: layer.active ? 0.86 : (realistic ? 0.64 : 0.78) }));
        }
        gLayers.append(g);
      });
      // playheads of the orchestra: where each sounding figure is in its melody (pulse on each note)
      for (const ph of playheads) {
        q.copy(ph.q).applyMatrix4(FRAME.matrix);
        if ((!isPano() && q.dot(fwd) <= 0.02) || (FRAME.horizon && q.y < 0)) continue;
        const p = project(q, camera, w, h); if (!p) continue;
        const o = Math.max(.25, Math.min(1, ph.level)).toFixed(2);
        gLayers.append(el('circle', { class: 'playhead halo', cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: (6 + 9 * ph.pulse).toFixed(1), opacity: (o * (.25 + .5 * ph.pulse)).toFixed(2) }));
        gLayers.append(el('circle', { class: 'playhead', cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: (2.4 + 1.6 * ph.pulse).toFixed(1), opacity: o }));
      }
      // labels of edge-less (textual) figures at the centroid of their visible members
      for (const layer of layers) {
        if (!layer.visible || !layer.label || !layer.verts || !layer.verts.length) continue;
        let sx = 0, n = 0, bottom = -Infinity, maxR = 0;
        for (const i of layer.verts) { const p = starXY(positions, i, camera, w, h); if (p) { sx += p[0]; n++; bottom = Math.max(bottom, p[1]); maxR = Math.max(maxR, visibleRadius(photometry[i * 2], realistic, 1)); } }
        if (!n) continue;
        // label under the group's lowest member, clear of the sprites
        const g = el('g', { class: 'figLabel' + (layer.tone === 'meso' ? ' meso' : ''), transform: `translate(${(sx / n).toFixed(1)} ${(bottom + maxR + 16).toFixed(1)})` });
        const t = el('text', { x: 0, y: 0, 'text-anchor': 'middle' }); t.textContent = layer.label; g.append(t); gLayers.append(g);
      }
      gMarks.replaceChildren();
      if (horizon) {
        const pt = v => { if (!isPano() && v.dot(fwd) <= 0.02) return null; return toScreen(v, camera, w, h, [0, 0]); };
        for (const [az, label] of [[0, 'N'], [90, 'E'], [180, 'S'], [270, 'O']]) {
          const v = new THREE.Vector3(Math.sin(az * Math.PI / 180), 0.012, -Math.cos(az * Math.PI / 180));
          const p = pt(v); if (!p || p[0] < -20 || p[0] > w + 20 || p[1] < -20 || p[1] > h + 20) continue;
          const t = el('text', { class: 'cardinal', x: p[0].toFixed(1), y: p[1].toFixed(1), 'text-anchor': 'middle' }); t.textContent = label; gMarks.append(t);
        }
        const z = pt(new THREE.Vector3(0, 1, 0)); if (z) { gMarks.append(el('circle', { class: 'zenith', cx: z[0], cy: z[1], r: 5 })); const t = el('text', { class: 'cardinal', x: z[0] + 10, y: z[1] + 4 }); t.textContent = 'Z'; gMarks.append(t); }
        if (sun && sun.alt > -1.5) { const p = pt(sun.vector); if (p) { gMarks.append(el('circle', { class: 'sun', cx: p[0], cy: p[1], r: 9 })); gMarks.append(tag(p, 'Soleil (scénario)', 'sunTag')); } }
      }
      function tag(p, text, cls) {
        const g = el('g', { class: 'tag ' + cls, transform: `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})` });
        const txt = el('text', { x: 14, y: -10 }); txt.textContent = text; g.append(txt); return g;
      }
      if (marker >= 0) { const p = starXY(positions, marker, camera, w, h); if (p) gMarks.append(el('circle', { class: 'marker', cx: p[0], cy: p[1], r: (visibleRadius(photometry[marker * 2], realistic, 1) + 5).toFixed(1) })); }
      let anchorP = null;
      if (anchor >= 0) { anchorP = starXY(positions, anchor, camera, w, h); if (anchorP) { gMarks.append(el('circle', { class: 'anchor', cx: anchorP[0], cy: anchorP[1], r: (visibleRadius(photometry[anchor * 2], realistic, 1) + 6).toFixed(1) })); gMarks.append(tag(anchorP, names(anchor), 'anchorTag')); } }
      if (drawing && candidate >= 0 && candidate !== anchor) {
        const p = starXY(positions, candidate, camera, w, h);
        if (p) { gMarks.append(el('circle', { class: 'candidate', cx: p[0], cy: p[1], r: (visibleRadius(photometry[candidate * 2], realistic, 1) + 4).toFixed(1) })); gMarks.append(tag(p, names(candidate), 'candTag')); }
        if (anchorP && p) gMarks.append(el('line', { class: 'guide', x1: anchorP[0], y1: anchorP[1], x2: p[0], y2: p[1] }));
      } else if (drawing && anchorP && pointer) {
        gMarks.append(el('line', { class: 'guide faint', x1: anchorP[0], y1: anchorP[1], x2: pointer[0], y2: pointer[1] }));
      }
    },
  };
}
