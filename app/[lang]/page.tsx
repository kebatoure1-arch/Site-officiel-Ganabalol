import Link from 'next/link'
import Art from '@/components/Art'
import ProjectCard from '@/components/ProjectCard'
import Partners from '@/components/Partners'
import PhotoGallery from '@/components/PhotoGallery'
import { expertises, projects, news, company, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = ui(lang)
  const p = (s: string) => `/${lang}${s}`
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="kicker">{tr(company.tagline, lang)}</p>
            <h1>{t.heroTitle}</h1>
            <p className="lead">{t.heroText}</p>
            <div className="actions">
              <Link className="btn" href={p('/projets/')}>{t.heroCta1}</Link>
              <Link className="btn btn-ghost" href={p('/contact/')}>{t.heroCta2}</Link>
            </div>
          </div>
          <div className="hero-art"><Art kind="hero" label="SCI GANABALOL" /></div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <p className="kicker">{t.introKicker}</p>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
            <Link className="link-arrow" href={p('/a-propos/')}>{t.more}</Link>
          </div>
          <aside className="mission">
            <h3>{t.missionTitle}</h3>
            <p>{t.missionText}</p>
          </aside>
        </div>
      </section>

      <section className="band band-navy">
        <div className="wrap">
          <h2>{t.metiersTitle}</h2>
          <p className="lead">{t.metiersText}</p>
          <div className="metiers">
            {expertises.map((e, i) => (
              <Link key={e.slug} className="metier" href={p(`/expertises/${e.slug}/`)}>
                <span className="metier-n" aria-hidden="true">{i + 1}</span>
                <h3>{tr(e.title, lang)}</h3>
                <p>{tr(e.short, lang)}</p>
              </Link>
            ))}
          </div>
          <dl className="stats">
            {t.stats.map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>{t.projectsTitle}</h2>
              <p className="lead">{t.projectsText}</p>
            </div>
            <Link className="link-arrow" href={p('/projets/')}>{t.nav.allProjects}</Link>
          </div>
          <div className="cards">
            {projects.map((pr) => <ProjectCard key={pr.slug} p={pr} lang={lang} />)}
          </div>
        </div>
      </section>

      <section className="band band-sand">
        <div className="wrap">
          <h2>{t.partnersTitle}</h2>
          <Partners lang={lang} />
          <PhotoGallery lang={lang} title={t.galleryTitle} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <h2>{t.newsTitle}</h2>
            <Link className="link-arrow" href={p('/actualites/')}>{t.newsAll}</Link>
          </div>
          <div className="news">
            {news.map((n) => (
              <article key={n.slug} className="ncard">
                <p className="ncard-meta"><span className="badge">{tr(n.tag, lang)}</span> {tr(n.date, lang)}</p>
                <h3>{tr(n.title, lang)}</h3>
                <p>{tr(n.text, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-row">
          <div>
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
          </div>
          <Link className="btn btn-gold" href={p('/contact/')}>{t.ctaBtn}</Link>
        </div>
      </section>
    </>
  )
}
