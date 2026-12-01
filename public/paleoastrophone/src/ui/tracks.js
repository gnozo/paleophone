import * as THREE from '../three.module.min.js';
import { toScreen } from '../render/projection.js';

// Tracking ("long exposure"): one point per tracked formation (centroid of its stars, or a single star) is recorded
// in the display frame while the scenario clock runs, and redrawn as a glowing line on a 2D canvas above the sky.
// Honest reading: a star's daily path seen from a fixed place is the same circle every day; what the seasons change is
// WHICH PART of that circle falls in the night. So points are flagged night (Sun < −12°) or day: night arcs glow,
// day arcs stay faint, and after weeks or months the bright arcs accumulate around the circle.
// Point flags: bit 0 = night, bit 1 = break before this point (time jump: stroboscope, night ±, clock set).
const TINTS = ['255,248,236', '236,200,140', '180,212,236', '222,196,236'];
const MAX_POINTS = 160000;

export function createTracks(canvas) {
  const ctx = canvas.getContext('2d');
  const tracks = [];
  const v = new THREE.Vector3(), p = [0, 0];
  let tintIndex = 0;

  function decimate(t) { // keep every other point, never lose a break
    const out = []; let carry = 0;
    for (let k = 0, n = t.pts.length / 4; k < n; k++) {
      const flag = t.pts[k * 4 + 3];
      carry |= flag & 2;
      if (k % 2 === 0 || k === n - 1) { out.push(t.pts[k * 4], t.pts[k * 4 + 1], t.pts[k * 4 + 2], (flag & 1) | carry); carry = 0; }
    }
    t.pts = out;
  }

  return {
    tracks,
    has: key => tracks.some(t => t.key === key),
    add(key, label, base) {
      if (tracks.some(t => t.key === key)) return false;
      if (tracks.length >= 4) tracks.shift();
      tracks.push({ key, label, base: base.clone().normalize(), pts: [], tint: TINTS[tintIndex++ % TINTS.length], since: null });
      return true;
    },
    remove(key) { const i = tracks.findIndex(t => t.key === key); if (i >= 0) tracks.splice(i, 1); },
    setBase(key, base) { const t = tracks.find(x => x.key === key); if (t) { t.base.copy(base).normalize(); t.breakNext = true; } }, // epoch change: a new circle starts
    clear() { for (const t of tracks) t.pts = []; },
    reset() { tracks.length = 0; },
    count() { return tracks.reduce((s, t) => s + t.pts.length / 4, 0); },
    /** Record the current display-frame position of every track under rotation m (base → display). */
    record(m, night, brkIn, tDays) {
      for (const t of tracks) {
        v.copy(t.base).applyMatrix4(m);
        const n = t.pts.length;
        let brk = brkIn; if (t.breakNext) { brk = true; t.breakNext = false; }
        if (!brk && n) { // skip sub-0.12° moves (keeps arrays small at slow speeds)
          const dot = v.x * t.pts[n - 4] + v.y * t.pts[n - 3] + v.z * t.pts[n - 2];
          if (dot > 0.9999978 && ((t.pts[n - 1] & 1) === (night ? 1 : 0))) continue;
        }
        t.pts.push(v.x, v.y, v.z, (night ? 1 : 0) | (brk ? 2 : 0));
        if (t.since == null) t.since = tDays;
        if (t.pts.length > MAX_POINTS * 4) decimate(t);
      }
    },
    draw(camera, horizon) {
      const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!tracks.length) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const t of tracks) {
        const night = new Path2D(), day = new Path2D(), dots = new Path2D();
        let prev = null, prevNight = false;
        for (let k = 0, n = t.pts.length / 4; k < n; k++) {
          const flag = t.pts[k * 4 + 3], isNight = (flag & 1) === 1, brk = (flag & 2) === 2;
          v.set(t.pts[k * 4], t.pts[k * 4 + 1], t.pts[k * 4 + 2]);
          const q = (horizon && v.y < 0) ? null : toScreen(v, camera, w, h, p);
          if (!q) { prev = null; continue; }
          const x = q[0], y = q[1];
          if (brk) { dots.moveTo(x + 1.8, y); dots.arc(x, y, 1.8, 0, Math.PI * 2); prev = null; }
          if (prev && Math.abs(x - prev[0]) < w * 0.5 && Math.abs(y - prev[1]) < h * 0.5) {
            const path = (isNight && prevNight) ? night : day;
            path.moveTo(prev[0], prev[1]); path.lineTo(x, y);
          }
          prev = [x, y]; prevNight = isNight;
        }
        ctx.strokeStyle = `rgba(${t.tint},0.16)`; ctx.lineWidth = 1; ctx.stroke(day);
        ctx.strokeStyle = `rgba(${t.tint},0.07)`; ctx.lineWidth = 9; ctx.stroke(night);
        ctx.strokeStyle = `rgba(${t.tint},0.16)`; ctx.lineWidth = 4; ctx.stroke(night);
        ctx.strokeStyle = `rgba(${t.tint},0.85)`; ctx.lineWidth = 1.2; ctx.stroke(night);
        ctx.fillStyle = `rgba(${t.tint},0.75)`; ctx.fill(dots);
        // current position: ring + label
        const n = t.pts.length / 4;
        if (n) {
          v.set(t.pts[n * 4 - 4], t.pts[n * 4 - 3], t.pts[n * 4 - 2]);
          const q = (horizon && v.y < 0) ? null : toScreen(v, camera, w, h, p);
          if (q) {
            ctx.globalCompositeOperation = 'source-over';
            ctx.strokeStyle = `rgba(${t.tint},0.95)`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(q[0], q[1], 7, 0, Math.PI * 2); ctx.stroke();
            ctx.font = '600 11px system-ui, sans-serif'; ctx.fillStyle = `rgba(${t.tint},0.95)`; ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.lineWidth = 3;
            ctx.strokeText(t.label, q[0] + 11, q[1] - 9); ctx.fillText(t.label, q[0] + 11, q[1] - 9);
            ctx.globalCompositeOperation = 'lighter';
          }
        }
      }
      ctx.globalCompositeOperation = 'source-over';
    },
  };
}
