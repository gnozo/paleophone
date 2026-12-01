import * as THREE from '../three.module.min.js';
import { sprite, profile } from './photometry.js';
import { toScreen, fromScreen, LIMIT_COS } from './projection.js';
import { FRAME } from './frame.js';

// Canvas 2D fallback engine (CPU). Same buffers API as the WebGL engine.
export function canvas2d(count, image) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Canvas 2D unavailable');
  const plate = document.createElement('canvas'); const plateContext = plate.getContext('2d');
  const overlay = document.createElement('canvas'); const ink = overlay.getContext('2d');
  const buffers = { positions: new Float32Array(count * 3), photometry: new Float32Array(count * 2), tint: new Float32Array(count * 3), emph: new Float32Array(count) };
  let bitmap, owners, small, source, cacheKey;
  const clip = new THREE.Vector3(), forward = new THREE.Vector3(), basis = new THREE.Vector3(), p = new THREE.Vector3();
  const frame = new THREE.Matrix4();
  const inv = new THREE.Matrix4();
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const scr = [0, 0];
  function project(v, camera) { return toScreen(v, camera, canvas.width, canvas.height, scr); }
  function background(camera, state) {
    if (!image.naturalWidth || !(FRAME.horizon || (state.milky && (state.realistic || state.milkySchema)))) return;
    if (!source) {
      const input = document.createElement('canvas'); input.width = image.naturalWidth; input.height = image.naturalHeight;
      const read = input.getContext('2d', { willReadFrequently: true }); read.drawImage(image, 0, 0);
      source = read.getImageData(0, 0, input.width, input.height);
    }
    const nextKey = [state.ra, state.dec, state.fov, state.exposure, state.realistic, canvas.width, canvas.height, frame.elements.join(), FRAME.matrix.elements.join(), FRAME.horizon, FRAME.proj, Math.round(state.sunAlt ?? -90)].join('/');
    if (cacheKey !== nextKey) {
      cacheKey = nextKey;
      inv.copy(new THREE.Matrix4().multiplyMatrices(FRAME.matrix, frame)).invert();
      const pixels = small.data;
      const exposure = state.exposure * (state.realistic ? 1 : 0.55);
      const tintRGB = state.realistic ? [0.69, 0.75, 0.87] : [0.8, 0.8, 0.8];
      // same curve as the WebGL shader (gamma 1.7, compression l/(0.55+l), ×0.62), applied on luminance, lightly tinted
      const milky = state.milky && (state.realistic || state.milkySchema) ? 1 : 0;
      const curve = Array.from({ length: 256 }, (_, i) => { let l = (i / 255) ** 1.7 * exposure * 1.6 * milky; l = l / (0.55 + l); return 255 * l * 0.62; });
      const lookup = tintRGB.map(c => curve.map(v => v * (0.65 + 0.35 * c)));
      let k = 0;
      for (let y = 0; y < small.height; y++) {
        for (let x = 0; x < small.width; x++) {
          fromScreen((x + .5) / small.width * canvas.width, (y + .5) / small.height * canvas.height, camera, canvas.width, canvas.height, basis);
          const wy = basis.y; basis.applyMatrix4(inv);
          if (FRAME.horizon && wy < 0) { const hatch = ((x + y) & 2) ? 8 : 0; pixels[k++] = 22 + hatch; pixels[k++] = 21 + hatch; pixels[k++] = 19 + hatch; pixels[k++] = 255; continue; }
          const u = .5 - Math.atan2(-basis.z, basis.x) / (2 * Math.PI), v = .5 - Math.asin(clamp(basis.y, -1, 1)) / Math.PI;
          const row = clamp(Math.floor(v * source.height), 0, source.height - 1), col = ((Math.floor(u * source.width) % source.width) + source.width) % source.width;
          const j = 4 * (row * source.width + col);
          if (state.realistic) { const g = Math.round(0.3 * source.data[j] + 0.5 * source.data[j + 1] + 0.2 * source.data[j + 2]); for (let c = 0; c < 3; c++) pixels[k++] = lookup[c][g]; }
          else { const g = curve[Math.round(0.3 * source.data[j] + 0.5 * source.data[j + 1] + 0.2 * source.data[j + 2])] * 0.8; pixels[k++] = g; pixels[k++] = g; pixels[k++] = g; }
          pixels[k++] = 255;
        }
      }
      plateContext.putImageData(small, 0, 0);
    }
    ctx.drawImage(plate, 0, 0, canvas.width, canvas.height);
  }
  return {
    canvas, name: 'Canvas 2D', buffers,
    commit() {},
    setFrameRotation(m4) { frame.copy(m4); cacheKey = null; },
    resize(w, h) {
      canvas.width = overlay.width = w; canvas.height = overlay.height = h;
      bitmap = ink.createImageData(w, h); owners = new Uint32Array(w * h);
      const factor = Math.min(1, 340 / Math.max(w, h));
      plate.width = Math.max(1, Math.round(w * factor)); plate.height = Math.max(1, Math.round(h * factor));
      small = plateContext.createImageData(plate.width, plate.height); cacheKey = null;
    },
    paint(camera, state) {
      const { width: w, height: h } = canvas;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
      background(camera, state);
      camera.getWorldDirection(forward);
      owners.fill(0);
      const data = bitmap.data; data.fill(0);
      const realistic = +state.realistic;
      const { positions, photometry, tint, emph } = buffers;
      for (let i = 0; i < count; i++) {
        const band = photometry[i * 2 + 1];
        if (!(band === 4 ? state.planets : state.bits[band])) continue;
        p.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]).applyMatrix4(FRAME.matrix);
        if ((FRAME.horizon && p.y < 0) || photometry[i * 2] > FRAME.limitMag) continue;
        const pr = project(p, camera);
        if (!pr) continue;
        const px = pr[0], py = pr[1];
        if (px < 0 || py < 0 || px >= w || py >= h) continue;
        const { size, lum } = sprite(photometry[i * 2], realistic, emph[i]);
        const radius = size / 2;
        const right = Math.min(w - 1, Math.floor(px + radius)), bottom = Math.min(h - 1, Math.floor(py + radius));
        for (let y = Math.max(0, Math.floor(py - radius)); y <= bottom; y++) {
          for (let x = Math.max(0, Math.floor(px - radius)); x <= right; x++) {
            const r = Math.hypot(x + .5 - px, y + .5 - py) / radius;
            if (r > 1) continue;
            const v = profile(r, lum, realistic);
            if (v < 2 / 255) continue;
            const intensity = Math.round(255 * v), index = y * w + x, j = index * 4;
            for (let c = 0; c < 3; c++) data[j + c] = Math.min(255, data[j + c] + intensity * (realistic ? tint[i * 3 + c] : 1));
            data[j + 3] = 255;
            if (!owners[index] || photometry[i * 2] < photometry[(owners[index] - 1) * 2]) owners[index] = i + 1;
          }
        }
      }
      ink.putImageData(bitmap, 0, 0);
      ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(overlay, 0, 0); ctx.globalCompositeOperation = 'source-over';
    },
    pick(camera, x, y) { return owners[y * canvas.width + x] - 1; },
  };
}
