import Link from 'next/link'
import { expertises, projects, company, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'
import LangSwitch from './LangSwitch'
import { MobileMenu, NavLinks, type NavItem } from './NavLinks'

export default function Header({ lang }: { lang: Lang }) {
  const t = ui(lang)
  const p = (s: string) => `/${lang}${s}`
  const items: NavItem[] = [
    { label: t.nav.home, href: p('/') },
    { label: t.nav.about, href: p('/a-propos/') },
    { label: t.nav.expertises, match: p('/expertises/'), sub: expertises.map((e) => ({ label: tr(e.title, lang), href: p(`/expertises/${e.slug}/`) })) },
    { label: t.nav.projects, match: p('/projets/'), sub: [...projects.map((x) => ({ label: x.name, href: p(`/projets/${x.slug}/`) })), { label: t.nav.allProjects, href: p('/projets/') }] },
    { label: t.nav.villas, href: p('/villas/') },
    { label: t.nav.news, href: p('/actualites/') },
    { label: t.nav.contact, href: p('/contact/') },
  ]
  return (
    <header className="site-header">
      <a className="skip" href="#main">{t.skip}</a>
      <div className="wrap header-row">
        <Link href={p('/')} className="brand" aria-label="SCI GANABALOL">
          <img src="/img/logo-verre.png" alt="SCI GANABALOL" width="620" height="345" />
        </Link>
        <nav aria-label={t.menu} className="nav-desktop"><NavLinks items={items} /></nav>
        <div className="header-tools">
          <a className="phone" href={company.phoneHref}>{company.phone}</a>
          <LangSwitch lang={lang} label={t.switchLang} />
          <MobileMenu label={t.menu}>
            <NavLinks items={items} />
            <a className="btn" href={company.phoneHref}>{company.phone}</a>
          </MobileMenu>
        </div>
      </div>
    </header>
  )
}
