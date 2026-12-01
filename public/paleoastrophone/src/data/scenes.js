// Scene presets (brief §2). Milestones are thousands of calendar years before 1950 (cal BP);
// astronomical year = 1950 − calBP ; a BCE year n is the astronomical year 1 − n (year 0 = 1 BCE).
// A scene is a computed sky, not a culture: the archaeological label is a regional anchor and implies no reading
// of any site. `figures` = editorial figures displayed when the scene is chosen (retrospective projection, with today's
// shape as a ghost). `culture` is only the default reading proposed when the scene is chosen (the two selectors stay independent).
export const SCENES = [
  { key: 'now', label: 'Aujourd’hui', year: 'now', culture: 'iau', convention: 'horloge de l’appareil · positions J2000', note: 'Étoiles à l’époque 2000.0 (HYG v4.1), planètes géocentriques du jour. Sphère de directions, sans lieu ni horizon.' },
  { key: 'babylon', label: 'Babylonie · MUL.APIN · vers 1000 av. n. è.', year: -999, culture: 'babylon', convention: 'av. n. è. (1000 av. n. è. = année astronomique −999)', note: 'Jalon nominal pour le compendium MUL.APIN (composition proposée vers 1000 av. n. è., témoin le plus ancien 687). Ciel calculé sans lieu : Babylone (32,5° N) et l’horizon viendront avec la tranche 2.' },
  { key: 'sumer', label: 'Sumer · IIIᵉ millénaire · repère −2500', year: -2500, culture: 'babylon', convention: 'av. n. è. (2501 av. n. è. = année astronomique −2500)', note: 'Repère physique seulement : aucun nom d’étoile sumérien n’est retenu ici. Les lectures MUL.APIN affichées sont marquées « transposé » (corpus postérieur d’environ 1 500 ans).' },
  { key: '8ka', label: 'Jōmon · 8 ka cal BP', year: -6050, calBP: 8000, culture: 'aurignacien', figures: ['uma'], convention: 'cal BP (1950 − 8000 = −6050)', note: 'Jalon régional : Kakinoshima, sud de Hokkaidō. Mouvements propres 3D (HYG), précession Vondrák 2011. Visibilité indicative.' },
  { key: '17ka', label: 'Magdalénien · 17 ka cal BP', year: -15050, calBP: 17000, culture: 'aurignacien', figures: ['uma'], convention: 'cal BP (1950 − 17000 = −15050)', note: 'Jalon régional de démonstration (vallée de la Vézère). Aucune association à un niveau ou à une image.' },
  { key: '24ka', label: 'Jalon libre · 24 ka cal BP', year: -22050, calBP: 24000, culture: 'aurignacien', figures: ['uma'], convention: 'cal BP (1950 − 24000 = −22050)', note: 'Jalon expérimental sans étiquette culturelle.' },
  { key: '36ka', label: 'Aurignacien · 36 ka cal BP', year: -34050, calBP: 36000, culture: 'aurignacien', figures: ['uma'], convention: 'cal BP (1950 − 36000 = −34050)', note: 'Jalon régional (environs de Chauvet, fourchette 37–33,5 ka pour la première phase de fréquentation). N’implique aucune lecture de la grotte.' },
];
