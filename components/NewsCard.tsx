import { news, tr, type Lang } from '@/lib/data'

export default function NewsCard({ n, lang, as: H = 'h3' }: { n: (typeof news)[number]; lang: Lang; as?: 'h2' | 'h3' }) {
  return (
    <article className="ncard rise" id={n.slug}>
      {n.photo && <img src={n.photo} alt="" width="1200" height="900" loading="lazy" />}
      <div>
        <p className="ncard-meta"><span className="badge">{tr(n.tag, lang)}</span> {tr(n.date, lang)}</p>
        <H>{tr(n.title, lang)}</H>
        <p>{tr(n.text, lang)}</p>
      </div>
    </article>
  )
}
