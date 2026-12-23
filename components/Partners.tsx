import Link from 'next/link'
import { partners, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export default function Partners({ lang }: { lang: Lang }) {
  const t = ui(lang)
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
      <li className="partner-join">
        <p>{t.joinText}</p>
        <Link className="link-arrow" href={`/${lang}/contact/`}>{t.joinBtn}</Link>
      </li>
    </ul>
  )
}
