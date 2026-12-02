import Layout from '../components/Layout'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { COLLECTIONS as collections } from '../components/collections'



export default function Collections() {
  const { locale } = useRouter()
  const fr = locale === 'fr'

  return (
    <Layout>
      <h2>Collections</h2>
      <p className="caption">
        {fr
          ? 'Sept lignes éditoriales, indicatives et évolutives. Une même œuvre peut relever de plusieurs collections.'
          : 'Seven editorial lines, indicative and evolving. A single work may belong to more than one collection.'}
      </p>

      <div style={{ marginTop: '50px' }}>
        {collections.map((col, i) => {
          const c = fr ? col.fr : col.en
          const last = i === collections.length - 1
          return (
            <div
              key={col.name}
              className="col-item"
              style={{
                marginBottom: '44px',
                paddingBottom: '44px',
                borderBottom: last ? 'none' : '1px dashed var(--border)',
              }}
            >
              <h3 style={{
                margin: '0 0 4px 0',
                fontSize: '22px',
                fontWeight: 700,
                color: col.color,
                letterSpacing: '-0.01em',
              }}>
                <Link href={`/collections/${col.slug}`} style={{ color: col.color, borderBottom: 'none' }}>{col.name}</Link>
              </h3>
              <p style={{
                margin: '0 0 14px 0',
                fontFamily: "'Instrument Serif', serif",
                fontStyle: 'italic',
                fontSize: '15px',
                color: 'var(--gray-relu)',
              }}>
                {c.subtitle}
              </p>
              <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.75' }}>
                {c.desc}
              </p>
            </div>
          )
        })}
      </div>
    </Layout>
  )
}
