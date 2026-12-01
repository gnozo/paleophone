// Lore — cultural readings of the sky, one record per culture, independent of the physical scene.
// Three registers are kept apart (brief §8): astronomical computation (elsewhere), observation scenario (scenes.js),
// cultural attribution (this file). Every entry carries a status and a source; nothing here is produced by the engine.
//
// Statuses: 'robuste' (identification shared by the editions and the secondary literature), 'courante' (standard but
// to be re-read on the primary edition), 'discutée' (published, contested), 'transposé' (a reading from another
// culture or period, shown on request only), 'indéterminé' (no attested name).
//
// Sources (abbreviations used below):
//  HP89 = Hunger & Pingree, MUL.APIN: An Astronomical Compendium in Cuneiform, AfO Beiheft 24, 1989 (identifications
//         relayed through secondary compilations; a re-reading on the edition is pending — audit 03 §5).
//  HS   = Hunger & Steele, The Babylonian Astronomical Compendium MUL.APIN, Routledge (2018/2019).
//  WP   = Wikipedia « MUL.APIN » and « Babylonian star catalogues » (consulted 2026-11-05), used only to cross-check HP89.
//  ICOMOS = Ruggles & Cotte (eds), Heritage Sites of Astronomy and Archaeoastronomy, ICOMOS–IAU thematic study, 2010, ch. 1.
//  R03  = Rappenglück, « The anthropoid in the sky: does a 32,000 years old ivory plate show the constellation Orion
//         combined with a pregnancy calendar? », in Calendars, Symbols and Orientations, Uppsala, 2003 (interprétation discutée).
//  R99  = Rappenglück, Eine Himmelskarte aus der Eiszeit?, 1999 (Lascaux ; interprétation discutée).
//  B23  = Bacon et al. 2023, Cambridge Archaeological Journal (calendrier lunaire) ; N24 = Nowell et al. 2024, réponse critique.

export const CULTURES = [
  { key: 'iau', label: 'Aujourd’hui · noms usuels (UAI)', short: 'UAI',
    note: 'Noms propres approuvés par l’UAI (WGSN) et désignations de Bayer / Flamsteed, via HYG v4.1. Entrée de médiation contemporaine ; aucun nom, tracé ni commentaire n’est attribué à Hubert Reeves.',
    epoch: [1900, 2100] },
  { key: 'babylon', label: 'Babylonie · MUL.APIN (vers 1000 av. n. è.)', short: 'MUL.APIN',
    note: 'Compendium astronomique en akkadien avec logogrammes sumériens. Témoin le plus ancien : 687 av. n. è. ; composition proposée vers 1000 av. n. è. (HP89), 1400–1100 (de Jong), 1370 ± 100 (Schaefer). Identifications courantes d’après HP89 via compilations secondaires : à relire sur l’édition avant usage scientifique. « Sumer » n’est pas un raccourci pour ce corpus.',
    epoch: [-1400, -300] },
  { key: 'aurignacien', label: 'Aurignacien · indéterminé (?)', short: '?',
    note: 'Aucun nom d’étoile n’est attesté pour l’Aurignacien, ni pour aucune culture paléolithique. Le « ? » déroule les hypothèses publiées (interprétations discutées, aucune consensuelle) et les lectures transposées d’autres cultures, marquées comme telles.',
    epoch: [-41000, -26000] },
];

// Region-level readings keyed by modern IAU constellation (3 letters). A star inherits a region reading only as an
// approximation ("par appartenance à la région moderne") — the IAU boundaries (1928) are not Babylonian.
export const BABYLON_REGIONS = {
  Tau: { sum: 'MUL.GU₄.AN.NA', akk: 'Alû', fr: 'le Taureau du Ciel', status: 'robuste', ref: 'HP89 I i 44 ; WP' },
  Ori: { sum: 'MUL.SIPA.ZI.AN.NA', akk: 'Šitaddaru / Šidallu', fr: 'le Fidèle Berger d’Anu', status: 'robuste', ref: 'HP89 I i 45 ; WP' },
  Per: { sum: 'MUL.ŠU.GI', akk: 'Šību', fr: 'le Vieillard (Enmešarra)', status: 'robuste', ref: 'HP89 ; WP' },
  Aur: { sum: 'MUL.GÀM', akk: 'Gamlu', fr: 'le Bâton courbe', status: 'robuste', ref: 'HP89 ; WP' },
  Gem: { sum: 'MUL.MAŠ.TAB.BA.GAL.GAL', akk: 'Tū’āmū rabûtu', fr: 'les Grands Jumeaux (Lugal-irra et Meslamta-ea)', status: 'robuste', ref: 'HP89 ; WP' },
  Cnc: { sum: 'MUL.AL.LUL', akk: 'Alluttu', fr: 'le Crabe', status: 'robuste', ref: 'HP89 ; WP' },
  Leo: { sum: 'MUL.UR.GU.LA', akk: 'Urgulû', fr: 'le Lion', status: 'robuste', ref: 'HP89 ; WP' },
  Vir: { sum: 'MUL.AB.SÍN', akk: 'Šer’u / Absinnu', fr: 'le Sillon', status: 'robuste', ref: 'HP89 ; WP' },
  Lib: { sum: 'MUL.ZI.BA.AN.NA', akk: 'Zibānītu', fr: 'la Balance', status: 'robuste', ref: 'HP89 ; WP' },
  Sco: { sum: 'MUL.GÍR.TAB', akk: 'Zuqaqīpu', fr: 'le Scorpion', status: 'robuste', ref: 'HP89 ; WP' },
  Sgr: { sum: 'MUL.PA.BIL.SAG', akk: 'Pabilsag', fr: 'Pabilsag (dieu de Larak)', status: 'robuste', ref: 'HP89 ; WP' },
  Cap: { sum: 'MUL.SUḪUR.MÁŠ', akk: 'Suḫurmāšu', fr: 'la Chèvre-Poisson', status: 'robuste', ref: 'HP89 ; WP' },
  Aqr: { sum: 'MUL.GU.LA', akk: 'Gula / « le Grand »', fr: 'le Grand (Ea)', status: 'robuste', ref: 'HP89 ; WP' },
  Psc: { sum: 'MUL.KUN.MEŠ · MUL.SIM.MAḪ · Anunītu', akk: 'Zibbātu · Šinūnūtu · Anunītu', fr: 'les Queues · l’Hirondelle (sud-ouest) · Anunītu (nord-est)', status: 'courante', ref: 'HP89 ; WP' },
  Ari: { sum: 'MUL.LÚ.ḪUN.GÁ', akk: 'Agru', fr: 'le Journalier (Dumuzi)', status: 'robuste', ref: 'HP89 ; WP' },
  Tri: { sum: 'MUL.APIN', akk: 'Epinnu', fr: 'la Charrue (avec γ And)', status: 'robuste', ref: 'HP89 I i 1 ; WP' },
  UMa: { sum: 'MUL.MAR.GÍD.DA', akk: 'Ereqqu', fr: 'le Chariot', status: 'robuste', ref: 'HP89 ; WP' },
  UMi: { sum: 'MUL.MAR.GÍD.DA.AN.NA', akk: 'Ereqqu ša šamê', fr: 'le Chariot du Ciel', status: 'courante', ref: 'HP89' },
  Boo: { sum: 'MUL.ŠU.PA', akk: 'Šūpa', fr: 'ŠU.PA (Enlil)', status: 'robuste', ref: 'HP89 I i 11' },
  Lyr: { sum: 'MUL.ÙZ', akk: 'Enzu', fr: 'la Chèvre', status: 'robuste', ref: 'HP89' },
  Cyg: { sum: 'MUL.UD.KA.DUḪ.A', akk: 'Nimru', fr: 'le Démon à la gueule béante / la Panthère', status: 'discutée', ref: 'HP89 ; Parpola 1993 (Cygne et partie de Céphée)' },
  Aql: { sum: 'MUL.TI₈.MUŠEN', akk: 'Erû', fr: 'l’Aigle', status: 'courante', ref: 'HP89' },
  Peg: { sum: 'MUL.IKU', akk: 'Ikû', fr: 'le Champ (le Carré de Pégase, avec α And)', status: 'robuste', ref: 'HP89 I i 1–2' },
  And: { sum: 'MUL.LU.LIM (?) · Anunītu', akk: 'Lulīmu · Anunītu', fr: 'le Cerf (Andromède selon Jeremias, Cassiopée selon Weidner)', status: 'discutée', ref: 'HP89 ; WP' },
  Cas: { sum: 'MUL.LU.LIM (?)', akk: 'Lulīmu', fr: 'le Cerf (attribution de Weidner ; Andromède selon d’autres)', status: 'discutée', ref: 'HP89 ; Weidner' },
  CMa: { sum: 'MUL.BAN · MUL.KAK.SI.SÁ', akk: 'Qaštu · Šukūdu', fr: 'l’Arc (τ, δ, σ, ε CMa) · la Flèche (Sirius)', status: 'robuste', ref: 'HP89 I ii 5–6' },
  Crv: { sum: 'MUL.UGA.MUŠEN', akk: 'Āribu', fr: 'le Corbeau', status: 'robuste', ref: 'HP89' },
  Cen: { sum: 'MUL.EN.TE.NA.BAR.ḪUM', akk: 'Ḫabaṣīrānu', fr: '(le Centaure moderne)', status: 'courante', ref: 'HP89' },
  Lup: { sum: 'MUL.ÙR.IDIM', akk: 'Uridimmu', fr: 'le Chien enragé', status: 'courante', ref: 'HP89' },
  Hya: { sum: 'MUL.MUŠ', akk: 'Nirāḫu / Bašmu', fr: 'le Serpent', status: 'courante', ref: 'HP89' },
  PsA: { sum: 'MUL.KU₆', akk: 'Nūnu', fr: 'le Poisson', status: 'courante', ref: 'HP89' },
  Car: { sum: 'MUL.NUN.KI', akk: 'Eridu', fr: 'l’étoile d’Eridu (Canopus)', status: 'courante', ref: 'HP89 ; Koch-Westenholz 1995 (Grande liste des étoiles)' },
  Com: { sum: 'MUL.A.EDIN', akk: 'Erua', fr: '(γ Com ?)', status: 'discutée', ref: 'compilations secondaires' },
};

// Individual stars. Keys are catalogue ids (HIP).
export const LORE = {
  'HIP 32349': { babylon: { sum: 'MUL.KAK.SI.SÁ', akk: 'Šukūdu', fr: 'la Flèche', ident: 'Sirius (α CMa)', status: 'robuste', ref: 'HP89 I ii 5 ; HS' }, aurignacien: { hyp: [] } },
  'HIP 69673': { babylon: { sum: 'MUL.ŠU.PA', akk: 'Šūpa', fr: 'ŠU.PA, « Enlil qui fixe le destin du pays »', ident: 'Arcturus (α Boo)', status: 'robuste', ref: 'HP89 I i 11 ; HS' } },
  'HIP 91262': { babylon: { sum: 'MUL.ÙZ', akk: 'Enzu', fr: 'la Chèvre', ident: 'Véga (α Lyr), étoile principale de la Chèvre', status: 'robuste', ref: 'HP89 I i 23' } },
  'HIP 49669': { babylon: { sum: 'MUL.LUGAL', akk: 'Šarru', fr: 'le Roi', ident: 'Régulus (α Leo)', status: 'robuste', ref: 'HP89 I i 10' } },
  'HIP 80763': { babylon: { sum: 'MUL.GABA GÍR.TAB', akk: 'Irat zuqaqīpi', fr: 'la Poitrine du Scorpion', ident: 'Antarès (α Sco)', status: 'robuste', ref: 'HP89 I ii 29 ; Hunger 1992' } },
  'HIP 65474': { babylon: { sum: 'MUL.AB.SÍN', akk: 'Šer’u', fr: 'le Sillon (son épi)', ident: 'Spica (α Vir)', status: 'robuste', ref: 'HP89 I i 20' } },
  'HIP 30438': { babylon: { sum: 'MUL.NUN.KI', akk: 'Eridu', fr: 'l’étoile d’Eridu', ident: 'Canopus (α Car)', status: 'courante', ref: 'HP89 ; Koch-Westenholz 1995' } },
  'HIP 113368': { babylon: { sum: 'MUL.KU₆', akk: 'Nūnu', fr: 'le Poisson', ident: 'Fomalhaut (α PsA)', status: 'courante', ref: 'HP89 I ii 15' } },
  'HIP 21421': { babylon: { sum: 'MUL.is lê', akk: 'Is lê', fr: 'la Mâchoire du Taureau (les Hyades)', ident: 'Aldébaran (α Tau) et les Hyades', status: 'courante', ref: 'HP89 I i 44' } },
  'HIP 24608': { babylon: { sum: 'MUL.GÀM', akk: 'Gamlu', fr: 'le Bâton courbe', ident: 'Capella (α Aur), étoile principale', status: 'courante', ref: 'HP89' } },
  'HIP 36850': { babylon: { sum: 'MUL.MAŠ.TAB.BA.GAL.GAL', akk: 'Tū’āmū rabûtu', fr: 'les Grands Jumeaux — Lugal-irra', ident: 'Castor (α Gem)', status: 'robuste', ref: 'HP89 I i 7' } },
  'HIP 37826': { babylon: { sum: 'MUL.MAŠ.TAB.BA.GAL.GAL', akk: 'Tū’āmū rabûtu', fr: 'les Grands Jumeaux — Meslamta-ea', ident: 'Pollux (β Gem)', status: 'robuste', ref: 'HP89 I i 7' } },
  'HIP 97649': { babylon: { sum: 'MUL.TI₈.MUŠEN', akk: 'Erû', fr: 'l’Aigle', ident: 'Altaïr (α Aql)', status: 'courante', ref: 'HP89 I ii 10' } },
  'HIP 17702': { babylon: { sum: 'MUL.MUL', akk: 'Zappu', fr: 'les Étoiles / la Touffe de poils', ident: 'Alcyone, Pléiades', status: 'robuste', ref: 'HP89 I i 43' }, aurignacien: { hyp: ['lascaux-pleiades'] } },
  'HIP 17847': { babylon: { sum: 'MUL.MUL', akk: 'Zappu', fr: 'les Étoiles', ident: 'Atlas, Pléiades', status: 'robuste', ref: 'HP89 I i 43' }, aurignacien: { hyp: ['lascaux-pleiades'] } },
  'HIP 17851': { babylon: { sum: 'MUL.MUL', akk: 'Zappu', fr: 'les Étoiles', ident: 'Pléioné, Pléiades', status: 'robuste', ref: 'HP89 I i 43' }, aurignacien: { hyp: ['lascaux-pleiades'] } },
  'HIP 17608': { babylon: { sum: 'MUL.MUL', akk: 'Zappu', fr: 'les Étoiles', ident: 'Mérope, Pléiades', status: 'robuste', ref: 'HP89 I i 43' }, aurignacien: { hyp: ['lascaux-pleiades'] } },
  'HIP 17573': { babylon: { sum: 'MUL.MUL', akk: 'Zappu', fr: 'les Étoiles', ident: 'Maia, Pléiades', status: 'robuste', ref: 'HP89 I i 43' }, aurignacien: { hyp: ['lascaux-pleiades'] } },
  'HIP 17499': { babylon: { sum: 'MUL.MUL', akk: 'Zappu', fr: 'les Étoiles', ident: 'Électre, Pléiades', status: 'robuste', ref: 'HP89 I i 43' }, aurignacien: { hyp: ['lascaux-pleiades'] } },
  'HIP 17531': { babylon: { sum: 'MUL.MUL', akk: 'Zappu', fr: 'les Étoiles', ident: 'Taygète, Pléiades', status: 'robuste', ref: 'HP89 I i 43' }, aurignacien: { hyp: ['lascaux-pleiades'] } },
  'HIP 17489': { babylon: { sum: 'MUL.MUL', akk: 'Zappu', fr: 'les Étoiles', ident: 'Célæno, Pléiades', status: 'robuste', ref: 'HP89 I i 43' }, aurignacien: { hyp: ['lascaux-pleiades'] } },
  'HIP 34444': { babylon: { sum: 'MUL.BAN', akk: 'Qaštu', fr: 'l’Arc', ident: 'Wezen (δ CMa)', status: 'courante', ref: 'HP89 I ii 6' } },
  'HIP 33579': { babylon: { sum: 'MUL.BAN', akk: 'Qaštu', fr: 'l’Arc', ident: 'Adhara (ε CMa)', status: 'courante', ref: 'HP89 I ii 6' } },
  'HIP 33856': { babylon: { sum: 'MUL.BAN', akk: 'Qaštu', fr: 'l’Arc', ident: 'σ CMa', status: 'courante', ref: 'HP89 I ii 6' } },
  'HIP 35415': { babylon: { sum: 'MUL.BAN', akk: 'Qaštu', fr: 'l’Arc', ident: 'τ CMa', status: 'courante', ref: 'HP89 I ii 6' } },
  'HIP 113963': { babylon: { sum: 'MUL.IKU', akk: 'Ikû', fr: 'le Champ', ident: 'Markab (α Peg), coin du Champ', status: 'robuste', ref: 'HP89 I i 1–2' } },
  'HIP 113881': { babylon: { sum: 'MUL.IKU', akk: 'Ikû', fr: 'le Champ', ident: 'Scheat (β Peg)', status: 'robuste', ref: 'HP89 I i 1–2' } },
  'HIP 1067': { babylon: { sum: 'MUL.IKU', akk: 'Ikû', fr: 'le Champ', ident: 'Algenib (γ Peg)', status: 'robuste', ref: 'HP89 I i 1–2' } },
  'HIP 677': { babylon: { sum: 'MUL.IKU', akk: 'Ikû', fr: 'le Champ', ident: 'Alpheratz (α And)', status: 'robuste', ref: 'HP89 I i 1–2' } },
  'HIP 9640': { babylon: { sum: 'MUL.APIN', akk: 'Epinnu', fr: 'la Charrue', ident: 'Almach (γ And), avec le Triangle', status: 'robuste', ref: 'HP89 I i 1' } },
  'HIP 8796': { babylon: { sum: 'MUL.APIN', akk: 'Epinnu', fr: 'la Charrue', ident: 'α Tri', status: 'robuste', ref: 'HP89 I i 1' } },
  'HIP 10064': { babylon: { sum: 'MUL.APIN', akk: 'Epinnu', fr: 'la Charrue', ident: 'β Tri', status: 'robuste', ref: 'HP89 I i 1' } },
  'HIP 10670': { babylon: { sum: 'MUL.APIN', akk: 'Epinnu', fr: 'la Charrue', ident: 'γ Tri', status: 'robuste', ref: 'HP89 I i 1' } },
  'HIP 59803': { babylon: { sum: 'MUL.UGA.MUŠEN', akk: 'Āribu', fr: 'le Corbeau', ident: 'Gienah (γ Crv)', status: 'robuste', ref: 'HP89' } },
  'HIP 61359': { babylon: { sum: 'MUL.UGA.MUŠEN', akk: 'Āribu', fr: 'le Corbeau', ident: 'Kraz (β Crv)', status: 'robuste', ref: 'HP89' } },
  'HIP 60965': { babylon: { sum: 'MUL.UGA.MUŠEN', akk: 'Āribu', fr: 'le Corbeau', ident: 'Algorab (δ Crv)', status: 'robuste', ref: 'HP89' } },
  'HIP 59316': { babylon: { sum: 'MUL.UGA.MUŠEN', akk: 'Āribu', fr: 'le Corbeau', ident: 'Minkar (ε Crv)', status: 'robuste', ref: 'HP89' } },
  // Orion: no individual Babylonian star names retained here (the figure is the Shepherd as a whole).
  'HIP 27989': { aurignacien: { hyp: ['geissenkloesterle-orion'] } },
  'HIP 25336': { aurignacien: { hyp: ['geissenkloesterle-orion'] } },
  'HIP 24436': { aurignacien: { hyp: ['geissenkloesterle-orion'] } },
  'HIP 27366': { aurignacien: { hyp: ['geissenkloesterle-orion'] } },
  'HIP 26727': { aurignacien: { hyp: ['geissenkloesterle-orion'] } },
  'HIP 26311': { aurignacien: { hyp: ['geissenkloesterle-orion'] } },
  'HIP 25930': { aurignacien: { hyp: ['geissenkloesterle-orion'] } },
  'HIP 26207': { aurignacien: { hyp: ['geissenkloesterle-orion'] } },
};

// Published hypotheses for the Palaeolithic (never shown as names; opened from the « ? »).
export const HYPOTHESES = {
  'geissenkloesterle-orion': {
    title: 'Plaquette en ivoire de Geißenklösterle (Jura souabe) lue comme Orion',
    period: 'Aurignacien, 35–32 ka BP (datation du niveau ; ICOMOS ch. 1)',
    claim: 'La figure anthropomorphe (« l’Adorant ») reproduirait la silhouette d’Orion ; les encoches du revers formeraient un calendrier lunaire ou de grossesse.',
    author: 'M. Rappenglück 2003 (R03)',
    status: 'interprétation discutée, non consensuelle',
    objections: 'Correspondance ouverte : étoiles, échelle, date et orientation choisies après observation ; aucune contrainte indépendante ; le portail ICOMOS–UAI l’enregistre comme proposition (« appears to relate »), sans validation.',
    test: 'Testable seulement comme expérience C (brief §8) : points relevés avant appariement, jeu nul tenant compte de la densité stellaire.',
  },
  'lascaux-pleiades': {
    title: 'Six points au-dessus de l’aurochs n° 18 (salle des Taureaux, Lascaux) lus comme les Pléiades',
    period: 'Magdalénien (Lascaux : discussion chronologique propre, voir ministère de la Culture) — pas l’Aurignacien',
    claim: 'Le groupe de points reproduirait les Pléiades au-dessus de l’œil du Taureau (Hyades), comme dans le ciel.',
    author: 'M. Rappenglück 1999 (R99) ; ICOMOS ch. 1 : « best publicised examples of possible representations »',
    status: 'interprétation discutée ; autre période (transposée ici)',
    objections: 'Groupes de points fréquents dans l’art pariétal ; sélection a posteriori ; la lecture calendaire associée (B23) est contestée (N24).',
    test: 'Même protocole : relevé préalable, alternatives comparables, sensibilité aux conventions.',
  },
};

/** Reading of a star in a culture. Returns {name, detail, status, kind} where kind ∈ individual|region|none. */
export function readingFor(star, culture, scene) {
  const lore = LORE[star.id] || {};
  if (culture === 'iau') return { name: star.name, kind: 'individual', status: 'nom usuel', detail: `${star.id}${star.con ? ' · ' + star.con : ''}` };
  if (culture === 'babylon') {
    const transposed = scene && scene.year !== 'now' && typeof scene.year === 'number' && (scene.year < -1400 || scene.year > -300) ? 'transposé' : null;
    if (lore.babylon) { const b = lore.babylon; return { name: b.sum, kind: 'individual', status: transposed || b.status, akk: b.akk, fr: b.fr, ident: b.ident, ref: b.ref }; }
    const r = BABYLON_REGIONS[star.con];
    if (r) return { name: r.sum, kind: 'region', status: transposed || r.status, akk: r.akk, fr: r.fr, ident: `par appartenance à la région moderne ${star.con} (frontières UAI 1928) — approximation`, ref: r.ref };
    return { name: '—', kind: 'none', status: 'non nommée', detail: `Aucune lecture MUL.APIN retenue pour ${star.name} (${star.con || 'région inconnue'}).` };
  }
  if (culture === 'aurignacien') return { name: '?', kind: 'none', status: 'indéterminé', hyp: (lore.aurignacien && lore.aurignacien.hyp) || [] };
  return { name: star.name, kind: 'individual', status: '' };
}
