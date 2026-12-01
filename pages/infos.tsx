import Layout from '../components/Layout'
import { useRouter } from 'next/router'
import Link from 'next/link'

export default function Infos() {
  const { locale } = useRouter()
  const fr = locale === 'fr'

  const items = [
    { slug: 'apropos',     fr: 'À propos',     en: 'About' },
    { slug: 'avertissement', href: '/manifeste', fr: 'Avertissement', en: 'Disclaimer' },
    { slug: 'association', fr: 'Association',  en: 'Association' },
    { slug: 'contact',     fr: 'Contact',      en: 'Contact' },
    { slug: 'archive',     fr: 'Archive',      en: 'Archive' },
  ]

  return (
    <Layout>
      <h2>Infos</h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '18px',
        marginTop: '28px',
      }}>
        {items.map(item => (
          <div key={item.slug}>
            <Link href={(item as { href?: string }).href || `/infos/${item.slug}`} style={{
              fontFamily: "'Unbounded', sans-serif",
              fontSize: '16px',
              fontWeight: 600,
              color: 'var(--cyan)',
              borderBottom: 'none',
            }}>
              {fr ? item.fr : item.en}
            </Link>
          </div>
        ))}
      </div>

      <hr />

      <p style={{ fontSize: '15px' }}>
        {fr
          ? <>Artistes — pour publier sur Paléophone et rejoindre l'association : <Link href="/publier">Publier sur Paléophone</Link></>
          : <>Artists — to publish on Paléophone and join the association: <Link href="/publier">Publish on Paléophone</Link></>
        }
      </p>

      <hr />

      <p className="mono-dim" style={{ lineHeight: '2.1' }}>
        <a href="https://paleophonerecords.bandcamp.com" target="_blank" rel="noopener noreferrer">Bandcamp</a>
        {' · '}
        <a href="https://alpha.subvert.fm/@paleophone" target="_blank" rel="noopener noreferrer">Subvert</a>
        {' · '}
        <a href="https://soundcloud.com/paleophonerecords" target="_blank" rel="noopener noreferrer">SoundCloud</a>
        {' · '}
        <a href="https://www.instagram.com/paleophonerecords/" target="_blank" rel="noopener noreferrer">Instagram</a>
        <br />
        <a href="mailto:paleophonerecords@gmail.com">paleophonerecords@gmail.com</a>
      </p>
    </Layout>
  )
}
