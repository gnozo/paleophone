// Stellar propagation in deep time — rectilinear 3D model (audit 01, §2).
// Input catalogue rows: [id, ra_deg, dec_deg, V, B-V, name, dist_pc|null, pmra_masyr(*cos dec), pmdec_masyr, rv_kms|null]
// Output per star: J2000-frame unit direction at epoch, modelled V, quality flags.
// Branches are explicit: no distance -> direction only (proper motion applied on the tangent plane, no perspective, flagged);
// no radial velocity -> v_r = 0 and flagged (error bound documented in audit 01 §4).

const D2R = Math.PI / 180;
const MAS2RAD = D2R / 3.6e6;
const KMS_TO_PCYR = (365.25 * 86400) / 3.0856775814913673e13;

export function unitVector(raDeg, decDeg) {
  const a = raDeg * D2R, d = decDeg * D2R, c = Math.cos(d);
  return [c * Math.cos(a), c * Math.sin(a), Math.sin(d)];
}
export function radecDeg(v) {
  const n = Math.hypot(v[0], v[1], v[2]);
  return [((Math.atan2(v[1], v[0]) * 180 / Math.PI) % 360 + 360) % 360, Math.asin(v[2] / n) * 180 / Math.PI];
}

/**
 * Propagate one catalogue row to year (astronomical, decimal). Returns {dir:[x,y,z] unit J2000, V, dV, flags:{noDist,noRv}}.
 */
export function propagateStar(row, year) {
  const [, ra, dec, V, , , dist, pmra, pmdec, rv] = row;
  const dt = year - 2000.0;
  const a = ra * D2R, d = dec * D2R;
  const sa = Math.sin(a), ca = Math.cos(a), sd = Math.sin(d), cd = Math.cos(d);
  const u = [cd * ca, cd * sa, sd];
  const e = [-sa, ca, 0];
  const n = [-sd * ca, -sd * sa, cd];
  const mra = pmra * MAS2RAD, mde = pmdec * MAS2RAD; // rad/yr
  const flags = { noDist: dist == null, noRv: rv == null };
  if (dist == null) {
    // Tangent-plane displacement only (small-angle, no perspective). Marked as approximate.
    const dx = mra * dt, dy = mde * dt;
    const p = [u[0] + e[0] * dx + n[0] * dy, u[1] + e[1] * dx + n[1] * dy, u[2] + e[2] * dx + n[2] * dy];
    const nn = Math.hypot(p[0], p[1], p[2]);
    return { dir: [p[0] / nn, p[1] / nn, p[2] / nn], V, dV: 0, flags };
  }
  const vr = (rv == null ? 0 : rv) * KMS_TO_PCYR; // pc/yr
  const vt = [mra * dist, mde * dist];
  const vel = [e[0] * vt[0] + n[0] * vt[1] + u[0] * vr, e[1] * vt[0] + n[1] * vt[1] + u[1] * vr, e[2] * vt[0] + n[2] * vt[1] + u[2] * vr];
  const p = [u[0] * dist + vel[0] * dt, u[1] * dist + vel[1] * dt, u[2] * dist + vel[2] * dt];
  const dnew = Math.hypot(p[0], p[1], p[2]);
  const dV = 5 * Math.log10(dnew / dist);
  return { dir: [p[0] / dnew, p[1] / dnew, p[2] / dnew], V: V + dV, dV, flags, dist: dnew };
}

/** Cal BP (years before 1950) -> astronomical year. */
export const yearFromCalBP = calBP => 1950 - calBP;
/** BCE year (e.g. 36000 BCE) -> astronomical year (year 0 = 1 BCE). */
export const yearFromBCE = bce => 1 - bce;
