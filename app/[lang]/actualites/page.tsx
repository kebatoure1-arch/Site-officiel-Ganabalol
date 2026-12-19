import PageHero from '@/components/PageHero'
import { news, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export const generateMetadata = async ({ params }: { params: Promise<{ lang: string }> }) => ({ title: ui((await params).lang as Lang).newsTitle })

export default async function News({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = ui(lang)
  return (
    <>
      <PageHero title={t.newsTitle} lead={t.newsLead} />
      <section className="band">
        <div className="wrap news">
          {news.length === 0 && <p>{t.newsEmpty}</p>}
          {news.map((n) => (
            <article key={n.slug} className="ncard" id={n.slug}>
              <p className="ncard-meta"><span className="badge">{tr(n.tag, lang)}</span> {tr(n.date, lang)}</p>
              <h2>{tr(n.title, lang)}</h2>
              <p>{tr(n.text, lang)}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
