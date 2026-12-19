import { partners, tr, type Lang } from '@/lib/data'

export default function Partners({ lang }: { lang: Lang }) {
  return (
    <ul className="partners">
      {partners.map((p) => (
        <li key={p.slug}>
          <div className="plogo">
            {p.logo ? <img src={p.logo} alt={p.name} loading="lazy" /> : <span>{p.name}</span>}
          </div>
          <p>{tr(p.role, lang)}</p>
        </li>
      ))}
    </ul>
  )
}
