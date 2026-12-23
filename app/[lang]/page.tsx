import Link from 'next/link'
import Art from '@/components/Art'
import Parcels from '@/components/Parcels'
import Plot from '@/components/Plot'
import ProjectCard from '@/components/ProjectCard'
import NewsCard from '@/components/NewsCard'
import Partners from '@/components/Partners'
import PhotoGallery from '@/components/PhotoGallery'
import { expertises, projects, news, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = ui(lang)
  const p = (s: string) => `/${lang}${s}`
  return (
    <>
      <section className="hero">
        <Art kind="hero" />
        <div className="wrap">
          <div className="hero-text">
            <h1>{t.heroTitle}</h1>
            <p className="lead">{t.heroText}</p>
            <div className="actions">
              <Link className="btn btn-gold" href={p('/projets/')}>{t.heroCta1}</Link>
              <Link className="btn btn-ghost" href={p('/contact/')}>{t.heroCta2}</Link>
            </div>
          </div>
        </div>
      </section>

      <dl className="wrap stats">
        {t.stats.map((s) => (
          <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
        ))}
      </dl>

      <section className="band">
        <div className="wrap split">
          <div className="rise">
            <h2>{t.introTitle}</h2>
            <p className="lead">{t.introText}</p>
            <Link className="link-arrow" href={p('/a-propos/')}>{t.more}</Link>
          </div>
          <div className="mission rise">
            <h3>{t.missionTitle}</h3>
            <p>{t.missionText}</p>
          </div>
        </div>
      </section>

      <section className="band band-navy">
        <div className="wrap">
          <h2>{t.metiersTitle}</h2>
          <p className="lead">{t.metiersText}</p>
          <div className="story">
          <div className="stage" aria-hidden="true">
            <div>{expertises.map((e, i) => <Plot key={e.slug} step={i} />)}</div>
          </div>
          <div className="metiers">
            {expertises.map((e, i) => (
              <Link key={e.slug} className="metier" href={p(`/expertises/${e.slug}/`)}>
                <Plot step={i} />
                <h3>{tr(e.title, lang)}</h3>
                <p>{tr(e.short, lang)}</p>
                <span className="link-arrow" aria-hidden="true">{t.more}</span>
              </Link>
            ))}
          </div>
          </div>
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
            {projects.map((pr, i) => <ProjectCard key={pr.slug} p={pr} lang={lang} feature={i === 0} />)}
          </div>
        </div>
      </section>

      <section className="photo-band">
        <img src="/img/villas/rue-f4.jpg" alt="" loading="lazy" width="1174" height="896" />
        <div className="wrap">
          <div>
            <h2>{t.villasHome}</h2>
            <p className="lead">{t.villasHomeText}</p>
            <Link className="btn btn-gold" href={p('/villas/')}>{t.villasCta}</Link>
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
            {news.map((n) => <NewsCard key={n.slug} n={n} lang={lang} />)}
          </div>
        </div>
      </section>

      <section className="cta">
        <Parcels />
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
