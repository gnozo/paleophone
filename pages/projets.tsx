import Layout from '../components/Layout'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { PROJECTS as projects } from '../components/catalogue'


export default function Projets() {
  const { locale } = useRouter()
  const fr = locale === 'fr'

  return (
    <Layout>
      <h2>{fr ? 'Projets' : 'Projects'}</h2>

      <div style={{ marginTop: '36px', display: 'grid', gap: '28px' }}>
        {projects.map(p => (
          <div key={p.slug} style={{
            paddingBottom: '24px',
            borderBottom: '1px dashed var(--border)',
          }}>
            <Link href={`/projets/${p.slug}`} style={{
              fontFamily: "'Unbounded', sans-serif",
              fontSize: '22px',
              fontWeight: 700,
              color: p.color,
              letterSpacing: '-0.01em',
              borderBottom: 'none',
            }}>
              {p.name}
            </Link>
            <p className="mono-dim" style={{ margin: '6px 0 0 0' }}>
              {fr ? p.fr : p.en}
            </p>
          </div>
        ))}
      </div>
    </Layout>
  )
}
