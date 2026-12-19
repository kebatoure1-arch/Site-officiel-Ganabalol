import Link from 'next/link'
import { expertises, projects, company, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'
import LangSwitch from './LangSwitch'

export default function Header({ lang }: { lang: Lang }) {
  const t = ui(lang)
  const p = (s: string) => `/${lang}${s}`
  const nav = (
    <ul className="nav-list">
      <li><Link href={p('/')}>{t.nav.home}</Link></li>
      <li><Link href={p('/a-propos/')}>{t.nav.about}</Link></li>
      <li className="has-sub">
        <span tabIndex={0}>{t.nav.expertises}</span>
        <ul className="sub">
          {expertises.map((e) => (
            <li key={e.slug}><Link href={p(`/expertises/${e.slug}/`)}>{tr(e.title, lang)}</Link></li>
          ))}
        </ul>
      </li>
      <li className="has-sub">
        <span tabIndex={0}>{t.nav.projects}</span>
        <ul className="sub">
          {projects.map((pr) => (
            <li key={pr.slug}><Link href={p(`/projets/${pr.slug}/`)}>{pr.name}</Link></li>
          ))}
          <li><Link href={p('/projets/')}>{t.nav.allProjects}</Link></li>
        </ul>
      </li>
      <li><Link href={p('/actualites/')}>{t.nav.news}</Link></li>
      <li><Link href={p('/contact/')}>{t.nav.contact}</Link></li>
    </ul>
  )
  return (
    <header className="site-header">
      <a className="skip" href="#main">{t.skip}</a>
      <div className="wrap header-row">
        <Link href={p('/')} className="brand" aria-label="SCI GANABALOL">
          <img src="/img/logo-ganabalol.png" alt="SCI GANABALOL" width="640" height="427" />
        </Link>
        <nav aria-label={t.menu} className="nav-desktop">{nav}</nav>
        <div className="header-tools">
          <a className="phone" href={company.phoneHref}>{company.phone}</a>
          <LangSwitch lang={lang} label={t.switchLang} />
          <details className="nav-mobile">
            <summary>{t.menu}</summary>
            <nav aria-label={t.menu}>{nav}</nav>
          </details>
        </div>
      </div>
    </header>
  )
}
