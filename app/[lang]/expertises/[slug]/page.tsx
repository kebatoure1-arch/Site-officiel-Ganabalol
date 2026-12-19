import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageHero from '@/components/PageHero'
import { LANGS, expertises, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export function generateStaticParams() {
  return LANGS.flatMap((lang) => expertises.map((e) => ({ lang, slug: e.slug })))
}

type P = { params: Promise<{ lang: string; slug: string }> }

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params
  const e = expertises.find((x) => x.slug === slug)
  return { title: e ? tr(e.title, lang as Lang) : '' }
}

export default async function Expertise({ params }: P) {
  const { lang: l, slug } = await params
  const lang = l as Lang
  const t = ui(lang)
  const e = expertises.find((x) => x.slug === slug)
  if (!e) notFound()
  return (
    <>
      <PageHero crumb={t.nav.expertises} title={tr(e.title, lang)} lead={tr(e.short, lang)} />
      <section className="band">
        <div className="wrap">
          <p className="lead narrow">{tr(e.intro, lang)}</p>
          <div className="values">
            {e.points.map((pt) => (
              <div key={pt.title.fr}><h3>{tr(pt.title, lang)}</h3><p>{tr(pt.text, lang)}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="band band-sand">
        <div className="wrap">
          <h2>{t.expertiseOthers}</h2>
          <div className="metiers light">
            {expertises.filter((x) => x.slug !== e.slug).map((x) => (
              <Link key={x.slug} className="metier" href={`/${lang}/expertises/${x.slug}/`}>
                <h3>{tr(x.title, lang)}</h3>
                <p>{tr(x.short, lang)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
