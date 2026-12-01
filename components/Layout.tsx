import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Galaxy from './Galaxy'
import { COLONNES } from './tools'
import { PROJECTS, ARTISTS } from './catalogue'

type LayoutProps = {
  children: React.ReactNode
  /** Densité galaxie augmentée pour l'accueil */
  dense?: boolean
}

type MenuItem = { label: string; href: string; external?: boolean }
type MenuColumn = { title?: string; href?: string; items: MenuItem[] }

/** Entrée de navigation à menu déroulant. Sur un appareil sans survol, le premier toucher ouvre, le second navigue. */
function NavMenu({ label, href, index, columns }: { label: string; href: string; index: string; columns: MenuColumn[] }) {
  const { pathname } = useRouter()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!open) return
    const out = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', out)
    return () => document.removeEventListener('mousedown', out)
  }, [open])
  useEffect(() => { setOpen(false) }, [pathname])
  return (
    <span ref={ref} className="nav-dropdown" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link href={href} className="nav-dropdown-trigger" onClick={(e) => {
        if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches && !open) { e.preventDefault(); setOpen(true) }
      }}>
        {label} <span className="nav-dropdown-arrow">▾</span>
      </Link>
      <span className={`nav-dropdown-menu${open ? ' open' : ''}`}>
        <Link href={href} className="nav-dropdown-item nav-dropdown-index">{index}</Link>
        <span className="nav-dropdown-cols">
          {columns.map((c, k) => (
            <span key={k} className="nav-dropdown-col">
              {c.title && (c.href ? <Link href={c.href} className="nav-dropdown-head">{c.title}</Link> : <span className="nav-dropdown-head">{c.title}</span>)}
              {c.items.map(x => (
                <a key={x.href} href={x.href} className="nav-dropdown-item"
                  target={x.external ? '_blank' : undefined} rel={x.external ? 'noopener' : undefined}>
                  {x.label}{x.external ? ' ↗' : ''}
                </a>
              ))}
            </span>
          ))}
        </span>
      </span>
    </span>
  )
}

export default function Layout({ children, dense = false }: LayoutProps) {
  const { locale, pathname } = useRouter()
  const fr = locale === 'fr'

  return (
    <>
      <Galaxy dense={dense} />

      <header>
        <p>{fr ? 'Musique Stratifiée' : 'Stratified Music'}</p>
      </header>

      <nav>
        <Link href="/">Paléophone</Link>
        <Link href="/collections">Collections</Link>
        <NavMenu label={fr ? 'Projets' : 'Projects'} href="/projets" index={fr ? 'Tout voir' : 'See all'} columns={[
          { title: 'Publications', href: '/projets', items: PROJECTS.map(p => ({ label: p.name, href: `/projets/${p.slug}/` })) },
          { title: fr ? 'Artistes' : 'Artists', href: '/artistes', items: ARTISTS.map(a => ({ label: a.name, href: `/artistes/${a.slug}/` })) },
        ]} />
        {COLONNES.map(c => (
          <NavMenu key={c.key} label={fr ? c.fr : c.en} href={`/outils/#${c.key}`} index={fr ? 'Tout voir' : 'See all'} columns={[
            { items: c.tools.filter(x => !x.avenir).map(x => ({ label: x.name, href: x.href, external: x.external })) },
          ]} />
        ))}
        <Link href="/infos">Infos</Link>

        <span className="locale-switch">
          <Link href={pathname} locale={fr ? 'en' : 'fr'}>
            {fr ? 'EN' : 'FR'}
          </Link>
        </span>
      </nav>

      <main>{children}</main>

      <footer>
        PALÉOPHONE 2026 ·{' '}
        <a href="mailto:paleophonerecords@gmail.com">
          paleophonerecords@gmail.com
        </a>
      </footer>

      <style jsx global>{`
        /* Menus déroulants (Projets, Outils, Instruments, Poèmes) */
        .nav-dropdown {
          position: relative;
          margin-right: 20px;
          display: inline-block;
        }

        .nav-dropdown-trigger {
          /* hérite des styles de nav a */
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .nav-dropdown-arrow {
          font-size: 9px;
          transition: transform 0.2s;
          opacity: 0.6;
        }

        .nav-dropdown:hover .nav-dropdown-arrow,
        .nav-dropdown:focus-within .nav-dropdown-arrow {
          transform: translateY(1px);
          opacity: 1;
        }

        .nav-dropdown-menu {
          position: absolute;
          top: calc(100% + 4px);
          left: -14px;
          min-width: 200px;
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(12px);
          border: 1px solid var(--border);
          padding: 8px 0;
          display: flex;
          flex-direction: column;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-4px);
          transition: opacity 0.15s, transform 0.15s, visibility 0.15s;
          z-index: 50;
          /* Pont invisible pour éviter que le menu se ferme au survol de l'espace */
        }
        .nav-dropdown-menu::before {
          content: '';
          position: absolute;
          top: -6px;
          left: 0;
          right: 0;
          height: 6px;
          /* pont de survol invisible */
        }

        .nav-dropdown-menu.open,
        .nav-dropdown:hover .nav-dropdown-menu {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .nav-dropdown-cols {
          display: flex;
          gap: 4px;
        }
        .nav-dropdown-col {
          display: flex;
          flex-direction: column;
          min-width: 170px;
        }
        .nav-dropdown-col + .nav-dropdown-col {
          border-left: 1px dashed var(--border);
        }
        .nav-dropdown-head {
          display: block;
          margin: 0 !important;
          padding: 6px 16px 4px;
          font-family: 'Instrument Serif', serif !important;
          font-style: italic;
          font-size: 12px !important;
          letter-spacing: 0 !important;
          text-transform: none !important;
          color: var(--hot) !important;
          border-bottom: none !important;
        }
        a.nav-dropdown-head:hover {
          color: var(--cyan) !important;
        }
        .nav-dropdown-item {
          display: block;
          padding: 8px 16px;
          margin: 0 !important;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gray-relu) !important;
          border-bottom: none !important;
          transition: background 0.15s, color 0.15s;
        }
        .nav-dropdown-item:hover {
          background: rgba(0, 255, 204, 0.08);
          color: var(--cyan) !important;
        }
        .nav-dropdown-index {
          font-family: 'Instrument Serif', serif !important;
          font-style: italic;
          font-size: 12px !important;
          text-transform: none !important;
          letter-spacing: 0 !important;
          color: var(--violet) !important;
          border-bottom: 1px dashed var(--border) !important;
          padding-bottom: 10px !important;
          margin-bottom: 4px !important;
        }
        .nav-dropdown-index:hover {
          color: var(--hot) !important;
        }

        /* Mobile : dropdown s'ouvre "inline" plutôt qu'en absolute */
        @media (max-width: 640px) {
          .nav-dropdown-menu {
            position: static;
            min-width: 0;
            background: transparent;
            border: none;
            padding: 4px 0 4px 16px;
            display: none;
          }
          .nav-dropdown-menu.open {
            display: flex;
          }
          /* Sur mobile on désactive l'ouverture au hover */
          .nav-dropdown:hover .nav-dropdown-menu:not(.open) {
            opacity: 0;
            visibility: hidden;
          }
          .nav-dropdown-item {
            padding: 4px 8px;
          }
          .nav-dropdown-cols {
            flex-direction: column;
          }
          .nav-dropdown-col + .nav-dropdown-col {
            border-left: none;
            margin-top: 6px;
          }
          .nav-dropdown-head {
            padding: 4px 8px 2px;
          }
        }
      `}</style>
    </>
  )
}
