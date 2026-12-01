// Observer on the ground: local sidereal angle from a scenario clock, horizontal frame rotation, scenario Sun.
// Conventions (brief §3.2): azimuth from North through East; E = −cosδ sinH, N = sinδ cosφ − cosδ cosH sinφ,
// U = sinδ sinφ + cosδ cosH cosφ; Three.js (x, y, z) = (E, U, −N).
// Deep-time clock: civil time is undefined (ΔT), so the clock is LOCAL MEAN SOLAR TIME of the scenario:
// tDays = 0 is local midnight on the night of the (northern) winter solstice, λ☉ = 270°. Mean Sun on the ecliptic of date
// (equation of time ±16 min ignored). The hour angle of the Sun is H☉ = 180° + 360°·frac(tDays); the sky rotates with
// LST = α☉ + H☉. Advancing by one whole day keeps the hour and moves the Sun by 0.9856° along the ecliptic (its RA moves
// by 0.9856°·cos ε near the equinoxes and 0.9856°/cos ε near the solstices: the obliquity part of the equation of time is
// therefore included, the eccentricity part — up to ±7.7 min today — is not).
import * as THREE from '../three.module.min.js';
const D = Math.PI / 180;
export const DEG_PER_DAY = 360 / 365.2422;

export function sunOfDate(tDays, obliquityDeg, lambda0 = 270) {
  const lam = ((lambda0 + DEG_PER_DAY * tDays) % 360 + 360) % 360;
  const e = obliquityDeg * D, l = lam * D;
  const ra = Math.atan2(Math.sin(l) * Math.cos(e), Math.cos(l)) / D, dec = Math.asin(Math.sin(l) * Math.sin(e)) / D;
  const H = ((180 + 360 * (tDays - Math.floor(tDays))) % 360 + 360) % 360;
  return { lambda: lam, ra: (ra + 360) % 360, dec, H, lst: ((ra + 360) % 360 + H) % 360 };
}
/** Rotation three_display <- three_base(equator of date) for latitude φ and local sidereal angle LST (deg). */
export function horizonMatrix(latDeg, lstDeg) {
  const phi = latDeg * D, lst = lstDeg * D;
  const C = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1); // eq -> three
  const Rz = new THREE.Matrix4().makeRotationZ(-lst);
  const M = new THREE.Matrix4().set(0, 1, 0, 0, -Math.sin(phi), 0, Math.cos(phi), 0, Math.cos(phi), 0, Math.sin(phi), 0, 0, 0, 0, 1); // (E,N,U) <- eq'
  return new THREE.Matrix4().multiplyMatrices(C, new THREE.Matrix4().multiplyMatrices(M, new THREE.Matrix4().multiplyMatrices(Rz, C.clone().invert())));
}
/** Altitude (deg) of an equator-of-date direction [x,y,z] for φ and LST. */
export function altitude(dir, latDeg, lstDeg) {
  const phi = latDeg * D, lst = lstDeg * D;
  const x = dir[0] * Math.cos(lst) + dir[1] * Math.sin(lst); // cosδ cosH
  return Math.asin(Math.max(-1, Math.min(1, dir[2] * Math.sin(phi) + x * Math.cos(phi)))) / D;
}
export function seasonLabel(lambda, southern = false) {
  const names = southern ? ['équinoxe de printemps austral (≈ mars)', 'solstice d’hiver austral (≈ juin)', 'équinoxe d’automne austral (≈ septembre)', 'solstice d’été austral (≈ décembre)']
    : ['équinoxe de printemps (≈ mars)', 'solstice d’été (≈ juin)', 'équinoxe d’automne (≈ septembre)', 'solstice d’hiver (≈ décembre)'];
  const k = Math.round(lambda / 90) % 4, off = lambda - k * 90;
  const d = Math.round(Math.abs(off > 180 ? off - 360 : off) / DEG_PER_DAY);
  return d < 4 ? names[k] : `${names[k]} ${off > 0 && off < 180 ? '+' : '−'}${d} j`;
}
/** Daylight limit magnitude from Sun altitude (indicative visibility, brief §4). */
export function limitMagnitude(sunAlt) {
  if (sunAlt > 0) return -99; if (sunAlt > -6) return -1 + (sunAlt / -6) * 2.5; if (sunAlt > -12) return 1.5 + ((sunAlt + 6) / -6) * 2.5; if (sunAlt > -18) return 4 + ((sunAlt + 12) / -6) * 3; return 99;
}
