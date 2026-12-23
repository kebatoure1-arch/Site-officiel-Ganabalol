import Link from 'next/link'
import { company, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export default function Footer({ lang }: { lang: Lang }) {
  const t = ui(lang)
  const p = (s: string) => `/${lang}${s}`
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <div className="footer-logo"><img src="/img/logo-ganabalol.png" alt="SCI GANABALOL" width="640" height="427" /></div>
          <p>{t.footerAbout}</p>
          <p className="gold">{tr(company.tagline, lang)}</p>
        </div>
        <div>
          <h2>{t.footerMap}</h2>
          <ul>
            <li><Link href={p('/')}>{t.nav.home}</Link></li>
            <li><Link href={p('/a-propos/')}>{t.nav.about}</Link></li>
            <li><Link href={p('/expertises/developpement-foncier/')}>{t.nav.expertises}</Link></li>
            <li><Link href={p('/projets/')}>{t.nav.projects}</Link></li>
            <li><Link href={p('/villas/')}>{t.nav.villas}</Link></li>
            <li><Link href={p('/actualites/')}>{t.nav.news}</Link></li>
            <li><Link href={p('/contact/')}>{t.nav.contact}</Link></li>
          </ul>
        </div>
        <div>
          <h2>{t.footerContact}</h2>
          <ul>
            <li><a href={company.phoneHref}>{company.phone}</a></li>
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><a href={company.mapUrl} rel="noopener" target="_blank">{company.address}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} SCI GANABALOL. {t.rights}</span>
        <span>
          <Link href={p('/mentions-legales/')}>{t.footerLegal}</Link> · <Link href={p('/confidentialite/')}>{t.footerPrivacy}</Link>
        </span>
      </div>
    </footer>
  )
}
