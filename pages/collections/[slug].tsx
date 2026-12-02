import Layout from '../../components/Layout'
import Link from 'next/link'
import { useRouter } from 'next/router'
import type { GetStaticPaths, GetStaticProps } from 'next'
import { COLLECTIONS, itemsOf } from '../../components/collections'

export const getStaticPaths: GetStaticPaths = async ({ locales }) => ({
  paths: COLLECTIONS.flatMap(c => (locales || ['fr']).map(locale => ({ params: { slug: c.slug }, locale }))),
  fallback: false,
})

export const getStaticProps: GetStaticProps = async ({ params }) => ({ props: { slug: String(params?.slug) } })

export default function CollectionPage({ slug }: { slug: string }) {
  const { locale } = useRouter()
  const fr = locale === 'fr'
  const col = COLLECTIONS.find(c => c.slug === slug)!
  const c = fr ? col.fr : col.en
  const items = itemsOf(slug)
  return (
    <Layout>
      <p className="small-label" style={{ color: 'var(--gray-relu)' }}><Link href="/collections">Collections</Link></p>
      <h2 style={{ color: col.color }}>{col.name}</h2>
      <p style={{ margin: '0 0 18px', fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: '16px', color: 'var(--gray-relu)' }}>{c.subtitle}</p>
      <p style={{ maxWidth: '680px', fontSize: '15px', lineHeight: 1.75 }}>{c.desc}</p>
      <ul style={{ listStyle: 'none', padding: 0, margin: '36px 0 0' }}>
        {items.length ? items.map(it => (
          <li key={it.name} style={{ padding: '10px 0', borderBottom: '1px dashed var(--border)', display: 'flex', gap: '12px', alignItems: 'baseline' }}>
            <a href={it.href} target={it.external ? '_blank' : undefined} rel={it.external ? 'noopener' : undefined}
              style={{ fontFamily: "'Unbounded', sans-serif", fontSize: '16px', fontWeight: 600, color: col.color, borderBottom: 'none' }}>
              {it.name}{it.external ? ' ↗' : ''}
            </a>
            {it.kind && <span className="mono-dim" style={{ fontSize: '11px' }}>{fr ? it.kind.fr : it.kind.en}</span>}
          </li>
        )) : <li className="mono-dim">{fr ? 'Rien encore.' : 'Nothing yet.'}</li>}
      </ul>
    </Layout>
  )
}
