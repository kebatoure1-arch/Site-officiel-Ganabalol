import Link from 'next/link'
import Art from './Art'
import { tr, type Lang, type Project } from '@/lib/data'
import { ui } from '@/lib/ui'

export default function ProjectCard({ p, lang, feature = false, as: H = 'h3' }: { p: Project; lang: Lang; feature?: boolean; as?: 'h2' | 'h3' }) {
  return (
    <article className={`pcard rise ${feature ? 'is-feature' : ''}`}>
      <div className="pcard-media"><Art kind={p.art} /></div>
      <div className="pcard-body">
        <p className="pcard-place">{tr(p.place, lang)}</p>
        <H><Link href={`/${lang}/projets/${p.slug}/`}>{p.name}</Link></H>
        <p>{tr(p.summary, lang)}</p>
        {feature && p.mix && (
          <dl className="minifacts">
            {p.mix.slice(0, 3).map((f) => <div key={f.label.fr}><dt>{tr(f.label, lang)}</dt><dd>{f.n}</dd></div>)}
          </dl>
        )}
        <p className="pcard-meta"><span className="badge">{tr(p.status, lang)}</span><span className="area">{p.area}</span></p>
        <span className="link-arrow" aria-hidden="true">{ui(lang).see}</span>
      </div>
    </article>
  )
}
