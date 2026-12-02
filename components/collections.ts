import { COLONNES } from './tools'

export type Collection = {
  name: string
  slug: string
  color: string
  fr: { subtitle: string; desc: string }
  en: { subtitle: string; desc: string }
}

export type Item = { name: string; href: string; external?: boolean; kind?: { fr: string; en: string } }

export const COLLECTIONS: Collection[] = [
  {
    name: 'Folclorum Imaginarium',
    slug: 'folclorum-imaginarium',
    color: 'var(--gold)',
    fr: {
      subtitle: 'Folklore imaginaire',
      desc: `Musiques électro-acoustiques puisant dans les répertoires traditionnels du monde entier — non pour les reproduire, mais pour les déplacer, les réactiver, les faire muter. Field recordings, instruments acoustiques, traitements électroniques. Une archéologie sonore tournée vers ce qui n'a pas encore eu lieu.`,
    },
    en: {
      subtitle: 'Imaginary Folklore',
      desc: `Electro-acoustic music drawing from traditional repertoires worldwide — not to reproduce them, but to displace, reactivate, and mutate them. Field recordings, acoustic instruments, electronic processing. A sonic archaeology oriented toward what has not yet happened.`,
    },
  },
  {
    name: 'Ars Moriendi',
    slug: 'ars-moriendi',
    color: 'var(--hot)',
    fr: {
      subtitle: "L'art de mourir",
      desc: `Musiques radicales, intransigeantes. Noise, punk, industriel, post-punk, expérimental abrasif. L'héritage du "& no future" comme posture esthétique, non comme nostalgie. Des œuvres qui refusent le confort d'écoute sans refuser la forme.`,
    },
    en: {
      subtitle: 'The Art of Dying',
      desc: `Radical, uncompromising music. Noise, punk, industrial, post-punk, abrasive experimental. The legacy of "& no future" as an aesthetic stance, not nostalgia. Works that refuse comfortable listening without refusing form.`,
    },
  },
  {
    name: 'Popinator Experrectus',
    slug: 'popinator-experrectus',
    color: 'var(--lime)',
    fr: {
      subtitle: 'Client de taverne réveillé',
      desc: `Musiques électroniques contemporaines pour dancefloor et casques. Acid, techno, footwork, UK bass, club mutations. Mais aussi des formes plus intimes — bedroom, ambient dancefloor, électronique nocturne. Le code pop déplacé : reconnaissable, mais décalé.`,
    },
    en: {
      subtitle: 'The Awakened Tavern Guest',
      desc: `Contemporary electronic music for dancefloors and headphones. Acid, techno, footwork, UK bass, club mutations. But also more intimate forms — bedroom, ambient dancefloor, nocturnal electronics. Pop codes displaced: recognisable, but off-centre.`,
    },
  },
  {
    name: 'Symphonica Electronica',
    slug: 'symphonica-electronica',
    color: 'var(--electric)',
    fr: {
      subtitle: 'Musique symphonique électronique',
      desc: `Le patrimoine musical occidental rencontré, parasité, réinterprété par les outils électroniques. Reprises radicales, collisions de registres, réorchestrations improbables. Du baroque en synthèse modulaire au classique en hardbass — l'électronique comme instrument de lecture critique du canon.`,
    },
    en: {
      subtitle: 'Electronic Symphonic Music',
      desc: `Western musical heritage encountered, hijacked, reinterpreted through electronic tools. Radical covers, register collisions, improbable reorchestrations. From baroque on modular synthesis to classical in hardbass — electronics as an instrument of critical reading of the canon.`,
    },
  },
  {
    name: 'Corpus Sonorum',
    slug: 'corpus-sonorum',
    color: 'var(--cyan)',
    fr: {
      subtitle: 'Matière sonore',
      desc: `Sound art et musique concrète orientés vers les matières sonores brutes : organiques, industrielles, artefactuelles, spéculatives. L'enregistrement comme geste. Le montage comme composition. Le son extrait de son contexte, transformé, laissé vieillir ou poussé à l'abstraction.`,
    },
    en: {
      subtitle: 'Sound Matter',
      desc: `Sound art and musique concrète oriented toward raw sonic materials: organic, industrial, artifactual, speculative. Recording as gesture. Editing as composition. Sound extracted from context, transformed, aged, or pushed into abstraction.`,
    },
  },
  {
    name: 'Viva Vox',
    slug: 'viva-vox',
    color: 'var(--violet)',
    fr: {
      subtitle: 'Voix vivante',
      desc: `La voix humaine dans tous ses états — vivante, archivée, artificielle, trouvée. Poésie sonore, spoken word, chant, performance vocale, synthèse et traitement. Archives de parole, enregistrements historiques retravaillés. La voix comme matière première et comme site de mémoire.`,
    },
    en: {
      subtitle: 'Living Voice',
      desc: `The human voice in all its states — living, archived, artificial, found. Sound poetry, spoken word, song, vocal performance, synthesis and processing. Speech archives, reworked historical recordings. The voice as raw material and as a site of memory.`,
    },
  },
  {
    name: 'Artefactum Speculativum',
    slug: 'artefactum-speculativum',
    color: 'var(--orange)',
    fr: {
      subtitle: 'Artefact spéculatif',
      desc: `Instrument numérique, outil informatique ou aberration logicielle créée de manière improvisée et sans cahier des charges clair. Leur nature peut varier de l'outil à caractère bureaucratique détourné poétiquement qui produisent de la distorsion cognitive à des réalisations conceptuelles au comportement univoque et transparent. Ces publications prennent la forme de pages web, de plugins, de logiciels exécutables, d'expériences (réalité augmentée ou diminuée). Elles peuvent, ou non, produire des pièces (texte, son, image, animation), des fichiers (presets, etc.). Elles s'exécutent sur le site du label, ou se téléchargent. Tous ces outils sont garantis contre la malveillance et sans risque technique.`,
    },
    en: {
      subtitle: 'Speculative Artefact',
      desc: `A digital instrument, computer tool, or software aberration created on the fly and without clear specifications. Their nature can range from bureaucratic tools poetically repurposed to produce cognitive distortion to conceptual works with unambiguous and transparent behavior. These releases take the form of web pages, plugins, executable software, and experiences (augmented or diminished reality). They may or may not produce content (text, sound, images, animations) or files (presets, etc.). They run on the label's website or can be downloaded. All these tools are guaranteed to be free from malicious intent and pose no technical risk.`,
    },
  },
]

/** Ce que chaque collection rassemble. */
export function itemsOf(slug: string): Item[] {
  switch (slug) {
    case 'folclorum-imaginarium':
      return [
        { name: 'Cheikh Efrita', href: '/projets/cheikh-efrita' },
        { name: 'Waham El Masir', href: '/projets/waham-el-masir' },
      ]
    case 'viva-vox':
      return [{ name: 'Iphigénie', href: '/projets/iphigenie' }]
    case 'popinator-experrectus':
      return [{ name: 'Cool Soussa', href: '/projets/cool-soussa' }]
    case 'artefactum-speculativum':
      return COLONNES.flatMap(c => c.tools.map(t => ({ name: t.name, href: t.href, external: t.external, kind: { fr: c.fr, en: c.en } })))
    default:
      return []
  }
}
