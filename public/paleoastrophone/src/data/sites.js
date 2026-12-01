// Observation sites — editorial, rounded coordinates (0,01°), to be checked against an official source before any
// publication (brief §2). A site is a point of view, never an attribution: nothing here implies a reading of the cave.
export const SITES = [
  { key: 'none', label: 'Sphère (sans lieu)', lat: null },
  { key: 'paris', label: 'Paris (repli éditorial)', lat: 48.86, lon: 2.35, note: 'Lieu de repli du brief §6, à remplacer par « Mon lieu ».' },
  { key: 'chauvet', label: 'Chauvet · Vallon-Pont-d’Arc', lat: 44.39, lon: 4.42, note: 'Environs de la grotte, dehors, relief générique.' },
  { key: 'lascaux', label: 'Lascaux · Montignac', lat: 45.05, lon: 1.17, note: 'Vallée de la Vézère, horizon géométrique.' },
  { key: 'altamira', label: 'Altamira · Santillana del Mar', lat: 43.38, lon: -4.12, note: 'Cantabrie.' },
  { key: 'sulawesi', label: 'Sulawesi · Maros-Pangkep (Leang Tedongnge)', lat: -4.98, lon: 119.63, note: 'Hémisphère sud : saisons et pôle inversés.' },
  { key: 'kakinoshima', label: 'Kakinoshima · Hokkaidō', lat: 41.93, lon: 140.92, note: 'Scénario Jōmon.' },
  { key: 'babylon', label: 'Babylone', lat: 32.54, lon: 44.42, note: 'Scénario MUL.APIN.' },
  { key: 'mine', label: 'Mon lieu', lat: null, lon: null, note: 'Géolocalisation du navigateur, après autorisation ; jamais transmise.' },
];
