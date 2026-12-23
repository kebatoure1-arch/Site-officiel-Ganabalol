import NewsCard from '@/components/NewsCard'
import PageHero from '@/components/PageHero'
import { news, type Lang } from '@/lib/data'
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
          {news.map((n) => <NewsCard key={n.slug} n={n} lang={lang} as="h2" />)}
        </div>
      </section>
    </>
  )
}
