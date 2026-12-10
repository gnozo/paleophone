import Layout from '../../components/Layout'
import { useRouter } from 'next/router'
import { useMemo, useState } from 'react'
import { COLONNES, MEDIUMS, type Medium, type Tool } from '../../components/tools'

function Row({ t, fr }: { t: Tool; fr: boolean }) {
  return (
    <li style={{ padding: '12px 0', borderBottom: '1px dashed var(--border)' }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'baseline', flexWrap: 'wrap' }}>
        <a href={t.href} target={t.external ? '_blank' : undefined} rel={t.external ? 'noopener' : undefined}
          style={{ fontFamily: "'Unbounded', sans-serif", fontSize: '16px', fontWeight: 600, color: t.color, borderBottom: 'none', whiteSpace: 'nowrap' }}>
          {t.name}{t.external ? ' ↗' : ''}
        </a>
        <span className="mono-dim" style={{ fontSize: '11px' }}>
          {t.date}{t.avenir ? (fr ? ' · à paraître' : ' · forthcoming') : ''} · {t.mediums.map(m => MEDIUMS.find(x => x.key === m)![fr ? 'fr' : 'en']).join(' · ')}
        </span>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--gray-relu)', margin: '4px 0 0' }}>{fr ? t.fr : t.en}</p>
      {t.applications?.map(a => (
        <p key={a.href} style={{ fontSize: '13px', margin: '4px 0 0' }}>
          <span className="mono-dim">{fr ? a.fr + ' : ' : a.en + ': '}</span>
          <a href={a.href} target="_blank" rel="noopener">{a.name} ↗</a>
        </p>
      ))}
    </li>
  )
}

function Column({ id, title, tools, fr }: { id: string; title: string; tools: Tool[]; fr: boolean }) {
  return (
    <div id={id} style={{ flex: '1 1 240px', minWidth: 0, scrollMarginTop: '24px' }}>
      <p className="small-label" style={{ color: 'var(--violet)', marginBottom: '4px' }}>{title}</p>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {tools.length ? tools.map(t => <Row key={t.name} t={t} fr={fr} />)
          : <li className="mono-dim" style={{ padding: '12px 0' }}>{fr ? 'rien avec ces filtres' : 'nothing with these filters'}</li>}
      </ul>
    </div>
  )
}

export default function Outils() {
  const { locale } = useRouter()
  const fr = locale === 'fr'
  const [medium, setMedium] = useState<Medium | null>(null)
  const [order, setOrder] = useState<'date' | 'nom'>('date')
  const [avenir, setAvenir] = useState(true)

  const filtre = (list: Tool[]) => {
    const out = list.filter(t => (!medium || t.mediums.includes(medium)) && (avenir || !t.avenir))
    return out.sort((a, b) => order === 'date' ? b.date.localeCompare(a.date) : a.name.localeCompare(b.name))
  }
  const colonnes = useMemo(() => COLONNES.map(c => ({ ...c, list: filtre(c.tools) })), [medium, order, avenir])

  const chip = (active: boolean, label: string, onClick: () => void) => (
    <button key={label} onClick={onClick} style={{
      font: "11px 'Space Mono', monospace", letterSpacing: '.06em', padding: '5px 10px', cursor: 'pointer',
      border: '1px solid var(--border)', background: active ? 'var(--white)' : 'transparent', color: active ? 'var(--bg)' : 'var(--gray-relu)',
    }}>{label}</button>
  )

  return (
    <Layout>
      <h2>Instruments</h2>
      <p className="caption" style={{ maxWidth: '600px' }}>
        {fr ? 'Pages web autonomes, sans serveur ni compte. Les fichiers ne quittent pas votre machine.'
            : 'Standalone web pages, no server, no account. Files never leave your machine.'}
        {' '}<a href="/collections/artefactum-speculativum" style={{ color: 'var(--orange)' }}>Artefactum Speculativum</a>
      </p>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', margin: '18px 0 28px', alignItems: 'center' }}>
        {chip(medium === null, fr ? 'tout' : 'all', () => setMedium(null))}
        {MEDIUMS.map(m => chip(medium === m.key, fr ? m.fr : m.en, () => setMedium(medium === m.key ? null : m.key)))}
        <span style={{ width: '12px' }} />
        {chip(order === 'date', fr ? 'par date' : 'by date', () => setOrder('date'))}
        {chip(order === 'nom', fr ? 'par nom' : 'by name', () => setOrder('nom'))}
        <span style={{ width: '12px' }} />
        {chip(avenir, fr ? 'à paraître' : 'forthcoming', () => setAvenir(!avenir))}
      </div>
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {colonnes.map(c => <Column key={c.key} id={c.key} title={fr ? c.fr : c.en} tools={c.list} fr={fr} />)}
      </div>
      <p className="mono-dim" style={{ marginTop: '40px' }}>
        <a href="https://github.com/gnozo/paleophone" target="_blank" rel="noopener">GitHub</a> · GPL-3.0
      </p>
    </Layout>
  )
}
