import Link from 'next/link'
import Art from './Art'
import { tr, type Lang, type Project } from '@/lib/data'
import { ui } from '@/lib/ui'

export default function ProjectCard({ p, lang }: { p: Project; lang: Lang }) {
  return (
    <article className="pcard">
      <Link href={`/${lang}/projets/${p.slug}/`} className="pcard-media" tabIndex={-1} aria-hidden="true">
        <Art kind={p.art} label={p.name} />
      </Link>
      <div className="pcard-body">
        <p className="pcard-place">{tr(p.place, lang)}</p>
        <h3><Link href={`/${lang}/projets/${p.slug}/`}>{p.name}</Link></h3>
        <p>{tr(p.summary, lang)}</p>
        <p className="pcard-meta"><span>{p.area}</span><span className="badge">{tr(p.status, lang)}</span></p>
      </div>
    </article>
  )
}
