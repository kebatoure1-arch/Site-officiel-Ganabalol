import Link from 'next/link'
import { notFound } from 'next/navigation'
import Art from '@/components/Art'
import ProjectChart from '@/components/ProjectChart'
import Zoom from '@/components/Zoom'
import ContactForm from '@/components/ContactForm'
import { LANGS, projects, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export function generateStaticParams() {
  return LANGS.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })))
}

type P = { params: Promise<{ lang: string; slug: string }> }

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params
  const p = projects.find((x) => x.slug === slug)
  return p ? { title: p.name, description: tr(p.summary, lang as Lang) } : {}
}

export default async function ProjectPage({ params }: P) {
  const { lang: l, slug } = await params
  const lang = l as Lang
  const t = ui(lang)
  const i = projects.findIndex((x) => x.slug === slug)
  if (i < 0) notFound()
  const p = projects[i]
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]
  return (
    <>
      <section className="project-hero">
        <Art kind={p.art} />
        <div className="wrap project-hero-text">
          <p className="crumb"><Link href={`/${lang}/projets/`}>{t.nav.projects}</Link></p>
          <h1>{p.name}</h1>
          <p className="lead">{tr(p.place, lang)} · {p.area}</p>
          <span className="badge badge-gold">{tr(p.status, lang)}</span>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <p className="lead">{tr(p.summary, lang)}</p>
            {p.body.map((b) => <p key={b.fr}>{tr(b, lang)}</p>)}
            <ProjectChart p={p} lang={lang} />
            {p.features && (
              <>
                <h2>{t.features}</h2>
                <ul className="chips">{p.features.map((f) => <li key={f.fr}>{tr(f, lang)}</li>)}</ul>
              </>
            )}
          </div>
          <div className="mission sticky">
            <h2>{t.facts}</h2>
            <dl className="idlist">
              {p.facts.map((f) => (
                <div key={f.label.fr}><dt>{tr(f.label, lang)}</dt><dd>{tr(f.value, lang)}</dd></div>
              ))}
            </dl>
            <h3>{t.location}</h3>
            <p>{tr(p.place, lang)}</p>
            <a className="link-arrow" href={p.mapUrl} target="_blank" rel="noopener">{t.openMap}</a>
          </div>
        </div>
      </section>

      {p.plans && (
        <section className="band band-sand">
          <div className="wrap">
            <h2>{t.plans}</h2>
            <div className="plans" tabIndex={0} role="group" aria-label={t.plans}>
              {p.plans.map((pl, n) => (
                <figure key={pl.src}>
                  <Zoom id={`plan-${n}`} src={pl.src} alt={tr(pl.caption, lang)} open={t.zoom} close={t.close}>
                    <img src={pl.src} alt="" loading="lazy" width="800" height="1120" />
                  </Zoom>
                  <figcaption>{tr(pl.caption, lang)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>{t.interested}</h2>
            <p>{t.interestedText}</p>
            <p className="small">{t.disclaimer}</p>
          </div>
          <ContactForm lang={lang} project={p.name} />
        </div>
      </section>

      <nav className="wrap pager" aria-label={t.nav.projects}>
        <Link href={`/${lang}/projets/${prev.slug}/`}><span>{t.prev}</span>{prev.name}</Link>
        <Link href={`/${lang}/projets/${next.slug}/`}><span>{t.next}</span>{next.name}</Link>
      </nav>
    </>
  )
}
