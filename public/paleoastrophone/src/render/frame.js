import * as THREE from '../three.module.min.js';
// Display frame shared by every renderer: a rotation applied on top of the CPU buffers (which stay in the equator-of-date
// or J2000 frame). Identity for the sphere; observer rotation (local sidereal angle + latitude) in "Depuis le sol" mode.
export const FRAME = {
  matrix: new THREE.Matrix4(),      // three_display <- three_base
  horizon: false,                   // mask the hemisphere below the ground (display y < 0)
  limitMag: 99,                     // stars fainter than this are hidden (daylight / twilight)
  proj: 'plan',                     // 'plan' (rectilinear, default since v3.2) | 'stereo' (conformal fish-eye) | 'pano' (cylindrical az/alt: straight horizon, ground mode)
};
