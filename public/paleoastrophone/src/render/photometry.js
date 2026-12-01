// Shared sprite photometry: one definition for GLSL and JS so the two engines and the picker agree.
// w = brightness rank (6.5 − V). Realistic diameter 2.6 + 2.2 w px (clamped 2–24), schema 1.8 + 1.25 w (1.8–12).
// Emphasised stars (members of a visible figure) are ×1.5 larger and slightly brighter.
export const GLSL_PHOTOMETRY = `
  float w = clamp(6.5 - m, -1.0, 8.0);
  float dReal = clamp(2.6 + 2.2 * w, 2.0, 24.0);
  float dSch = clamp(1.8 + 1.25 * w, 1.8, 12.0);
  float size = mix(dSch, dReal, realistic) * (1.0 + 0.5 * emph);
  float lum = clamp(0.32 + 0.085 * w, 0.3, 1.0);
  lum = mix(lum, min(1.0, lum * 1.2 + 0.1), emph);
`;
export const GLSL_PROFILE = `
  float core = exp(-r * r * 7.5);
  float halo = 0.28 * exp(-r * r * 3.2) * (1.0 - smoothstep(0.75, 1.0, r));
  float disk = 1.0 - smoothstep(0.55, 0.85, r);
  float v = mix(disk * mix(0.7, 1.0, lum), (core + halo) * lum, realistic);
`;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (a, b, v) => { const f = clamp((v - a) / (b - a), 0, 1); return f * f * (3 - 2 * f); };
export function sprite(V, realistic, emph = 0) {
  const w = clamp(6.5 - V, -1, 8);
  const dReal = clamp(2.6 + 2.2 * w, 2, 24), dSch = clamp(1.8 + 1.25 * w, 1.8, 12);
  const size = (realistic ? dReal : dSch) * (1 + 0.5 * emph);
  let lum = clamp(0.32 + 0.085 * w, 0.3, 1);
  if (emph) lum = Math.min(1, lum * 1.2 + 0.1);
  return { size, lum };
}
export function profile(r, lum, realistic) {
  if (realistic) return (Math.exp(-r * r * 7.5) + 0.28 * Math.exp(-r * r * 3.2) * (1 - smooth(0.75, 1, r))) * lum;
  return (1 - smooth(0.55, 0.85, r)) * (0.7 + 0.3 * lum);
}
/** Visible radius in CSS px (where the profile drops under ~2/255), used to trim figure edges and weight picking. */
export function visibleRadius(V, realistic, emph = 0) {
  const { size } = sprite(V, realistic, emph);
  return realistic ? size * 0.42 : size * 0.45;
}
