/** Outils, instruments et poèmes de Paléophone : une seule liste pour la page /outils/ et le menu de navigation.
 *  Une entrée « avenir » apparaît sur la page (à paraître) mais pas dans le menu. */
export type Medium = 'visuel' | 'sonore' | 'ludique' | 'scientifique'

export type Tool = {
  name: string
  href: string
  color: string
  external?: boolean
  /** première publication, AAAA-MM */
  date: string
  mediums: Medium[]
  fr: string
  en: string
  avenir?: boolean
  /** applications publiées ailleurs (ex. Bernifal pour Eidolon) */
  applications?: { name: string; href: string; fr: string; en: string }[]
}

export const MEDIUMS: { key: Medium; fr: string; en: string }[] = [
  { key: 'visuel', fr: 'visuel', en: 'visual' },
  { key: 'sonore', fr: 'sonore', en: 'sound' },
  { key: 'ludique', fr: 'ludique', en: 'play' },
  { key: 'scientifique', fr: 'scientifique', en: 'science' },
]

/** Outils : instruments savants, liés à la thèse. */
export const OUTILS: Tool[] = [
  { name: 'LucidStrata', href: '/luciDStrata/', color: 'var(--cyan)', date: '2026-03', mediums: ['visuel', 'scientifique'],
    fr: 'Décorrélation des couleurs d\'une image, d\'une vidéo ou d\'une caméra, jouée dans le temps.',
    en: 'Colour decorrelation of an image, a video or a camera feed, played over time.' },
  { name: 'Eidolon', href: '/eidolon/', color: 'var(--gold)', date: '2026-03', mediums: ['visuel', 'scientifique'],
    fr: 'Visionneuse de relevés 3D sous lumière rasante, enchaînement de modèles.',
    en: '3D survey viewer under raking light, model sequencing.',
    applications: [{ name: 'Grotte de Bernifal', href: 'https://benjaminefrati.com/Bernifal/',
      fr: 'première application', en: 'first application' }] },
  { name: 'Diaclase', href: '/diaclase/', color: 'var(--hot)', date: '2026-03', mediums: ['ludique', 'scientifique'],
    fr: 'Enregistrement et analyse du rythme des commandes d\'une manette de jeu.',
    en: 'Recording and rhythm analysis of gamepad inputs.' },
  { name: 'BRANCHE', href: '/branche/', color: 'var(--lime)', date: '2026-10', mediums: ['scientifique'],
    fr: 'Parcimonie, consensus et bootstrap sur une matrice de caractères, dans le navigateur.',
    en: 'Parsimony, consensus and bootstrap on a character matrix, in the browser.' },
  { name: 'Knap-Knapp', href: 'http://benjaminefrati.com/knap-knapp', color: 'var(--orange)', external: true, date: '2026-09', mediums: ['ludique', 'sonore', 'scientifique'],
    fr: 'Simulateur de taille de la pierre.',
    en: 'Flint-knapping simulator.' },
]

/** Instruments : arty. */
export const INSTRUMENTS: Tool[] = [
  { name: 'Archéophone', href: '/archeophone/', color: 'var(--cyan)', date: '2026-11', mediums: ['sonore', 'visuel'],
    fr: 'Instrument à dessiner : un geste sur une cible devient une boucle ; chaque son est un taxon dont on suit la lignée.',
    en: 'A drawing instrument: a gesture on a target becomes a loop; every sound is a taxon whose lineage you follow.' },
  { name: 'Paléo-Astro-Phone', href: '/paleoastrophone/', color: 'var(--gold)', date: '2026-12', mediums: ['visuel', 'sonore'],
    fr: 'Le ciel d\'une grotte à une date donnée, vu depuis le sol, avec ses lectures selon les cultures ; chaque constellation joue sa mélodie.',
    en: 'The sky above a cave at a given date, seen from the ground, read across cultures; every constellation plays its melody.' },
]

/** Poèmes. */
export const POEMES: Tool[] = [
  { name: 'Data Farming Simulator', href: '/datafarmingsimulator/', color: 'var(--violet)', date: '2026-07', mediums: ['ludique'],
    fr: 'Archival intelligence.',
    en: 'Archival intelligence.' },
]

/** Colonnes de la page Instruments et du menu de navigation. Pour en ajouter une : ici seulement. */
export const COLONNES: { key: string; fr: string; en: string; tools: Tool[] }[] = [
  { key: 'outils', fr: 'Outils', en: 'Tools', tools: OUTILS },
  { key: 'instruments', fr: 'Instruments', en: 'Instruments', tools: INSTRUMENTS },
  { key: 'poemes', fr: 'Poèmes', en: 'Poems', tools: POEMES },
]
