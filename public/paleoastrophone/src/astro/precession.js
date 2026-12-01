// Long-term precession of the ecliptic and equator — port of ERFA ltpecl / ltpequ / ltp
// (Vondrák, Capitaine & Wallace 2011, A&A 534 A22, erratum 2012). Valid ±200 millennia around J2000.
// Input: Julian epoch (e.g. 2000.0, -34050.0). Vectors are expressed in the J2000 mean equatorial frame
// (x toward the equinox, z toward the pole). Matrix rp maps J2000 directions to the mean equator and equinox of date.
// Accuracy (authors): comparable to IAU 2006 near J2000, a few arcseconds over the historical period,
// a few tenths of a degree at ±200 ka. This port is checked against pyerfa in tests/astro.test.mjs.

const DAS2R = Math.PI / (180 * 3600);
const D2PI = 2 * Math.PI;

const PQPOL = [[5851.607687, -0.1189000, -0.00028913, 0.000000101], [-1600.886300, 1.1689818, -0.00000020, -0.000000437]];
const PQPER = [
  [708.15, -5486.751211, -684.661560, 667.666730, -5523.863691],
  [2309.00, -17.127623, 2446.283880, -2354.886252, -549.747450],
  [1620.00, -617.517403, 399.671049, -428.152441, -310.998056],
  [492.20, 413.442940, -356.652376, 376.202861, 421.535876],
  [1183.00, 78.614193, -186.387003, 184.778874, -36.776172],
  [622.00, -180.732815, -316.800070, 335.321713, -145.278396],
  [882.00, -87.676083, 198.296701, -185.138669, -34.744450],
  [547.00, 46.140315, 101.135679, -120.972830, 22.885731],
];
const XYPOL = [[5453.282155, 0.4252841, -0.00037173, -0.000000152], [-73750.930350, -0.7675452, -0.00018725, 0.000000231]];
const XYPER = [
  [256.75, -819.940624, 75004.344875, 81491.287984, 1558.515853],
  [708.15, -8444.676815, 624.033993, 787.163481, 7774.939698],
  [274.20, 2600.009459, 1251.136893, 1251.296102, -2219.534038],
  [241.45, 2755.175630, -1102.212834, -1257.950837, -2523.969396],
  [2309.00, -167.659835, -2660.664980, -2966.799730, 247.850422],
  [492.20, 871.855056, 699.291817, 639.744522, -846.485643],
  [396.10, 44.769698, 153.167220, 131.600209, -1393.124055],
  [288.90, -512.313065, -950.865637, -445.040117, 368.526116],
  [231.10, -819.415595, 499.754645, 584.522874, 749.045012],
  [1610.00, -538.071099, -145.188210, -89.756563, 444.704518],
  [620.00, -189.793622, 558.116553, 524.429630, 235.934465],
  [157.87, -402.922932, -23.923029, -13.549067, 374.049623],
  [220.30, 179.516345, -165.405086, -210.157124, -171.330180],
  [1200.00, -9.814756, 9.344131, -44.919798, -22.899655],
];

/** Ecliptic pole unit vector at Julian epoch epj (J2000 equatorial frame). */
export function eclipticPole(epj) {
  const eps0 = 84381.406 * DAS2R;
  const t = (epj - 2000) / 100;
  let p = 0, q = 0;
  const w0 = D2PI * t;
  for (const [per, c1, c2, s1, s2] of PQPER) { const a = w0 / per, s = Math.sin(a), c = Math.cos(a); p += c * c1 + s * s1; q += c * c2 + s * s2; }
  let w = 1;
  for (let i = 0; i < 4; i++) { p += PQPOL[0][i] * w; q += PQPOL[1][i] * w; w *= t; }
  p *= DAS2R; q *= DAS2R;
  let r = 1 - p * p - q * q; r = r < 0 ? 0 : Math.sqrt(r);
  const s = Math.sin(eps0), c = Math.cos(eps0);
  return [p, -q * c - r * s, -q * s + r * c];
}

/** Equator (celestial) pole unit vector at Julian epoch epj (J2000 equatorial frame). */
export function equatorPole(epj) {
  const t = (epj - 2000) / 100;
  let x = 0, y = 0;
  const w0 = D2PI * t;
  for (const [per, c1, c2, s1, s2] of XYPER) { const a = w0 / per, s = Math.sin(a), c = Math.cos(a); x += c * c1 + s * s1; y += c * c2 + s * s2; }
  let w = 1;
  for (let i = 0; i < 4; i++) { x += XYPOL[0][i] * w; y += XYPOL[1][i] * w; w *= t; }
  x *= DAS2R; y *= DAS2R;
  let z = 1 - x * x - y * y; z = z < 0 ? 0 : Math.sqrt(z);
  return [x, y, z];
}

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = v => { const n = Math.hypot(v[0], v[1], v[2]); return [v[0] / n, v[1] / n, v[2] / n]; };

/** Precession matrix (3 rows) from J2000 to the mean equator & equinox of epoch epj. */
export function precessionMatrix(epj) {
  const peqr = equatorPole(epj), pecl = eclipticPole(epj);
  const eqx = norm(cross(peqr, pecl));
  const mid = cross(peqr, eqx);
  return [eqx, mid, peqr];
}

/** Obliquity of the ecliptic (degrees) at epoch epj. */
export function obliquity(epj) {
  const a = equatorPole(epj), b = eclipticPole(epj);
  return Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) * 180 / Math.PI;
}

export const applyMatrix = (m, v) => [
  m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2],
  m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2],
  m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2],
];
