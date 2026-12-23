import Link from 'next/link'
import PageHero from '@/components/PageHero'
import Partners from '@/components/Partners'
import PhotoGallery from '@/components/PhotoGallery'
import { company, expertises, tr, type Lang } from '@/lib/data'
import { ambition, brochure, commitments, domains, mission, slogan, vision } from '@/lib/presentation'
import { ui } from '@/lib/ui'

export const generateMetadata = async ({ params }: { params: Promise<{ lang: string }> }) => ({ title: ui((await params).lang as Lang).aboutTitle })

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = ui(lang)
  return (
    <>
      <PageHero title={t.aboutTitle} lead={tr(slogan, lang)} />
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
            <a className="btn" href={brochure.href} target="_blank" rel="noopener">{tr(brochure.label, lang)}</a>
          </div>
          <div className="mission">
            <h3>{t.idTitle}</h3>
            <dl className="idlist">
              <div><dt>{lang === 'fr' ? 'Forme' : 'Legal form'}</dt><dd>{tr(company.form, lang)}</dd></div>
              <div><dt>{lang === 'fr' ? 'Création' : 'Founded'}</dt><dd>{company.founded}</dd></div>
              <div><dt>RCCM</dt><dd>{company.rccm}</dd></div>
              <div><dt>NINEA</dt><dd>{company.ninea}</dd></div>
              <div><dt>{t.address}</dt><dd>{company.address}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section className="band band-navy">
        <div className="wrap triad">
          <div className="rise"><h2>{t.visionTitle}</h2><p>{tr(vision, lang)}</p></div>
          <div className="rise"><h2>{t.missionTitle}</h2><p>{tr(mission, lang)}</p></div>
          <div className="rise"><h2>{t.ambitionTitle}</h2><p>{tr(ambition, lang)}</p></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>{t.domainsTitle}</h2>
          <p className="lead">{t.domainsText}</p>
          <div className="domains">
            {domains.map((d) => (
              <div key={d.title.fr}>
                <h3>{tr(d.title, lang)}</h3>
                <ul className="ticks">{d.items.map((i) => <li key={i.fr}>{tr(i, lang)}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band band-sand">
        <div className="wrap">
          <h2>{t.valuesTitle}</h2>
          <div className="values five">
            {t.values.map((v) => (
              <div key={v.t}><h3>{v.t}</h3><p>{v.d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split commit">
          <h2>{t.commitTitle}</h2>
          <ul className="ticks">{commitments.map((c) => <li key={c.fr}>{tr(c, lang)}</li>)}</ul>
        </div>
      </section>
      <section className="band band-line">
        <div className="wrap split">
          <div>
            <h2>{t.govTitle}</h2>
            <p>
              {lang === 'fr'
                ? `La SCI GANABALOL est dirigée par ${company.manager}, gérant. Chaque programme est porté par une société de projet dédiée, avec des comptes séquestres et un reporting régulier aux partenaires financiers.`
                : `SCI GANABALOL is managed by ${company.manager}, managing partner. Each programme is carried by a dedicated project company, with escrow accounts and regular reporting to financial partners.`}
            </p>
          </div>
          <div>
            <h2>{t.nav.expertises}</h2>
            <ul className="plain">
              {expertises.map((e) => (
                <li key={e.slug}><Link className="link-arrow" href={`/${lang}/expertises/${e.slug}/`}>{tr(e.title, lang)}</Link></li>
              ))}
            </ul>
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
    </>
  )
}
