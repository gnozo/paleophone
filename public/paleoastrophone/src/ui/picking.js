import * as THREE from '../three.module.min.js';
import { visibleRadius } from '../render/photometry.js';
import { toScreen, isPano } from '../render/projection.js';
import { FRAME } from '../render/frame.js';

// Picking policy (audit 02 §5.1): a direct hit on the drawn sprite wins; otherwise, within a tolerance radius
// in CSS px (mouse 10, touch 24), choose the candidate minimising (distance − 0.9 × drawn radius): a bright star
// nearby beats a faint star under the finger. Returns {index, direct, candidates:[{index, d}]} sorted by score.
export function createPicker({ engine, camera, count, buffers, state, isEnabled }) {
  const v = new THREE.Vector3(), fwd = new THREE.Vector3(), clip = new THREE.Vector3();
  function toDevice(x, y) {
    const c = engine.canvas;
    return [Math.floor(x * c.width / c.clientWidth), Math.floor(y * c.height / c.clientHeight)];
  }
  function screenXY(i, w, h) {
    const { positions } = buffers;
    v.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]).applyMatrix4(FRAME.matrix);
    if ((!isPano() && v.dot(fwd) <= 0) || (FRAME.horizon && v.y < 0) || buffers.photometry[i * 2] > FRAME.limitMag) return null;
    const p = toScreen(v, camera, w, h, [0, 0]);
    if (!p || p[0] < -0.1 * w || p[0] > 1.1 * w || p[1] < -0.1 * h || p[1] > 1.1 * h) return null;
    return p;
  }
  return {
    screenXY(i) { camera.getWorldDirection(fwd); return screenXY(i, engine.canvas.clientWidth, engine.canvas.clientHeight); },
    pick([x, y], radius, { exclude = -1, starsOnly = false } = {}) {
      const w = engine.canvas.clientWidth, h = engine.canvas.clientHeight;
      if (x < 0 || y < 0 || x >= w || y >= h) return { index: -1, direct: false, candidates: [] };
      camera.getWorldDirection(fwd);
      const [px, py] = toDevice(x, y);
      let direct = engine.pick(camera, px, py);
      if (direct >= 0 && (!isEnabled(direct) || direct === exclude || (starsOnly && buffers.photometry[direct * 2 + 1] === 4))) direct = -1;
      const candidates = [];
      const r2 = radius * radius;
      const { photometry, emph } = buffers;
      for (let i = 0; i < count; i++) {
        if (!isEnabled(i) || i === exclude) continue;
        if (starsOnly && photometry[i * 2 + 1] === 4) continue;
        const p = screenXY(i, w, h);
        if (!p) continue;
        const dx = p[0] - x, dy = p[1] - y, d2 = dx * dx + dy * dy;
        if (d2 > r2 + 400) continue;
        const d = Math.sqrt(d2);
        const rr = visibleRadius(photometry[i * 2], state.realistic, emph[i]);
        if (d > radius + rr) continue;
        candidates.push({ index: i, d, score: d - 0.9 * rr });
      }
      candidates.sort((a, b) => a.score - b.score || a.d - b.d);
      if (direct >= 0) {
        const k = candidates.findIndex(c => c.index === direct);
        if (k > 0) candidates.unshift(...candidates.splice(k, 1));
        else if (k < 0) candidates.unshift({ index: direct, d: 0, score: -1 });
        return { index: direct, direct: true, candidates };
      }
      return { index: candidates.length ? candidates[0].index : -1, direct: false, candidates };
    },
  };
}
