import Link from 'next/link'
import Zoom from '@/components/Zoom'
import { tr, type Lang } from '@/lib/data'
import { brochure, evolution, methods, villas } from '@/lib/presentation'
import { ui } from '@/lib/ui'

export const generateMetadata = async ({ params }: { params: Promise<{ lang: string }> }) => ({ title: ui((await params).lang as Lang).villasTitle })

export default async function Villas({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = ui(lang)
  const area = (s: string) => (lang === 'en' ? s.replace(',', '.') : s)
  return (
    <>
      <section className="photo-band photo-hero">
        <img src="/img/villas/rue-f4.jpg" alt="" width="1174" height="896" />
        <div className="wrap">
          <div>
            <h1>{t.villasTitle}</h1>
            <p className="lead">{t.villasLead}</p>
            <Link className="btn btn-gold" href={`/${lang}/contact/`}>{t.ctaBtn}</Link>
          </div>
        </div>
      </section>

      {villas.map((v) => (
        <section key={v.id} id={v.id} className="band villa">
          <div className="wrap">
            <div className="villa-top">
              <img className="villa-facade" src={v.facade} alt={`${tr(v.name, lang)}, ${lang === 'fr' ? 'perspective de la façade' : 'front view'}`} loading="lazy" width={v.size[0]} height={v.size[1]} />
              <div className="rise">
                <h2>{tr(v.name, lang)}</h2>
                <p className="villa-area">{area(v.area)} <span>{t.built}</span></p>
                <p className="lead">{tr(v.text, lang)}</p>
                <h3>{t.composition}</h3>
                <ul className="ticks">{v.rooms.map((r) => <li key={r.fr}>{tr(r, lang)}</li>)}</ul>
              </div>
            </div>
            <div className="villa-plans">
              {v.plans.map((pl, n) => (
                <figure key={pl.src}>
                  <Zoom id={`${v.id}-${n}`} src={pl.src} alt={tr(pl.caption, lang)} open={t.zoom} close={t.close}>
                    <img src={pl.src} alt="" loading="lazy" width={pl.size[0]} height={pl.size[1]} />
                  </Zoom>
                  <figcaption>{tr(pl.caption, lang)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="band band-navy">
        <div className="wrap split">
          <div>
            <h2>{t.evoTitle}</h2>
            <p className="lead">{t.evoText}</p>
            <ul className="ticks">{evolution.map((e) => <li key={e.fr}>{tr(e, lang)}</li>)}</ul>
          </div>
          <dl className="evo">
            <div><dt>{t.evoFrom}, F4</dt><dd>≈ 100 m²</dd></div>
            <div><dt>{t.evoTo}, F5</dt><dd>≈ 185 m²</dd></div>
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{t.methodsTitle}</h2>
          <p className="lead">{t.methodsText}</p>
          <div className="methods">
            {methods.map((m) => (
              <div key={m.img}>
                <img src={m.img} alt="" loading="lazy" width={m.size[0]} height={m.size[1]} />
                <h3>{tr(m.title, lang)}</h3>
                <p>{tr(m.text, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-row">
          <div>
            <h2>{t.villasAsk}</h2>
            <p>{t.villasAskText}</p>
            <p className="small">{t.villasNote}</p>
          </div>
          <div className="actions">
            <Link className="btn btn-gold" href={`/${lang}/contact/`}>{t.ctaBtn}</Link>
            <a className="btn btn-ghost" href={brochure.href} target="_blank" rel="noopener">{tr(brochure.label, lang)}</a>
          </div>
        </div>
      </section>
    </>
  )
}
