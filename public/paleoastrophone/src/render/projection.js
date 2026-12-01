import * as THREE from '../three.module.min.js';
import { FRAME } from './frame.js';

// Stereographic (conformal) projection shared by the WebGL shaders, the Canvas 2D engine, the SVG overlay and the picker.
// Why: the gnomonic projection of a perspective camera stretches angles by 1/cos²θ (×2.6 at the edge of a 104° field),
// so a figure changed shape when the view turned. Stereographic preserves local shapes; sizes grow by (1+cosθ)/2
// only (+24 % at 52° from the centre). The camera object is kept for orientation (matrixWorld) and fov only.
//
// Camera space: forward is −z. For a unit direction d, cosθ = −d.z and p = d.xy / (1 + cosθ) (|p| = tan(θ/2)).
// NDC = (p.x · s / aspect, p.y · s) with s = 1 / tan(fov/4), so the vertical field fits exactly.
export const LIMIT_COS = -0.2; // directions more than ~102° from the centre are dropped

export const GLSL_STEREO = `
  uniform float projScale, aspect, plan;
  vec4 stereo(vec3 eye, out float ct) {
    vec3 d = normalize(eye);
    ct = -d.z;
    vec2 p = d.xy / (1.0 + ct);
    if (plan > 0.5) { if (ct < 0.05) ct = -1.0; else p = d.xy / ct; } // rectilinear: behind / grazing directions are culled
    return vec4(p.x * projScale / aspect, p.y * projScale, 0.5, 1.0);
  }`;

// 'plan' (v3.2): rectilinear (gnomonic) projection, the one of a camera or a first-person game: every great circle,
// the horizon included, is a straight line; no curvature anywhere. Its cost is the stretch toward the edges (1/cos² θ),
// which is why its field is capped at PLAN_MAX_FOV. NDC = d.xy / cosθ · 1/tan(fov/2).
export const PLAN_MAX_FOV = 75;
export const scaleFor = fovDeg => FRAME.proj === 'plan' ? 1 / Math.tan(fovDeg * Math.PI / 360) : 1 / Math.tan(fovDeg * Math.PI / 720);

// Panorama ("pano", ground mode): cylindrical equirectangular projection in azimuth / altitude of the display frame
// (world y = up). The horizon is a straight line, verticals stay vertical; the vertical field `fov` maps linearly
// to the viewport height. Azimuth from North through East: az = atan2(x, −z).
export const GLSL_PANO = `
  uniform float pano, az0, alt0, halfV;
  vec4 panoProj(vec3 w, out float ok) {
    vec3 d = normalize(w);
    float az = atan(d.x, -d.z), alt = asin(clamp(d.y, -1.0, 1.0));
    float da = az - az0; da = da - 6.28318530718 * floor((da + 3.14159265359) / 6.28318530718);
    ok = abs(da) < 3.08 ? 1.0 : -1.0;
    return vec4(da / (halfV * aspect), (alt - alt0) / halfV, 0.5, 1.0);
  }`;
const fwdTmp = new THREE.Vector3();
export function panoCentre(camera) {
  fwdTmp.set(0, 0, -1).transformDirection(camera.matrixWorld);
  return [Math.atan2(fwdTmp.x, -fwdTmp.z), Math.asin(THREE.MathUtils.clamp(fwdTmp.y, -1, 1))];
}
export const isPano = () => FRAME.proj === 'pano';

const tmp = new THREE.Vector3();
/** World unit vector → CSS/pixel coordinates in a w×h viewport, or null when outside the projected hemisphere. */
export function toScreen(v, camera, w, h, out = [0, 0]) {
  if (FRAME.proj === 'pano') {
    const [az0, alt0] = panoCentre(camera), half = camera.fov * Math.PI / 360;
    const len = Math.hypot(v.x, v.y, v.z) || 1;
    let da = Math.atan2(v.x, -v.z) - az0; da -= 2 * Math.PI * Math.floor((da + Math.PI) / (2 * Math.PI));
    if (Math.abs(da) > 3.08) return null;
    const alt = Math.asin(THREE.MathUtils.clamp(v.y / len, -1, 1));
    out[0] = (1 + da / (half * camera.aspect)) / 2 * w;
    out[1] = (1 - (alt - alt0) / half) / 2 * h;
    return out;
  }
  tmp.copy(v).applyMatrix4(camera.matrixWorldInverse);
  const ct = -tmp.z;
  if (FRAME.proj === 'plan' ? ct < 0.05 : ct < LIMIT_COS) return null;
  const k = scaleFor(camera.fov) / (FRAME.proj === 'plan' ? ct : 1 + ct);
  out[0] = (1 + tmp.x * k / camera.aspect) / 2 * w;
  out[1] = (1 - tmp.y * k) / 2 * h;
  return out;
}
/** Inverse: viewport coordinates → world unit vector. */
export function fromScreen(x, y, camera, w, h, out = new THREE.Vector3()) {
  if (FRAME.proj === 'pano') {
    const [az0, alt0] = panoCentre(camera), half = camera.fov * Math.PI / 360;
    const az = az0 + (x / w * 2 - 1) * half * camera.aspect;
    const alt = THREE.MathUtils.clamp(alt0 + (1 - y / h * 2) * half, -Math.PI / 2, Math.PI / 2);
    return out.set(Math.sin(az) * Math.cos(alt), Math.sin(alt), -Math.cos(az) * Math.cos(alt));
  }
  const s = scaleFor(camera.fov);
  const px = (x / w * 2 - 1) * camera.aspect / s, py = (1 - y / h * 2) / s;
  const r = Math.hypot(px, py), th = FRAME.proj === 'plan' ? Math.atan(r) : 2 * Math.atan(r);
  if (r < 1e-9) out.set(0, 0, -1); else out.set(Math.sin(th) * px / r, Math.sin(th) * py / r, -Math.cos(th));
  return out.applyMatrix4(camera.matrixWorld).normalize(); // camera sits at the origin: pure rotation
}
