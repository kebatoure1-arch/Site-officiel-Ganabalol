import { tr, type Lang, type Project } from '@/lib/data'
import { ui } from '@/lib/ui'

// Répartition des lots (Lac City) ou distances (Kiniabour), selon les données du projet.
export default function ProjectChart({ p, lang }: { p: Project; lang: Lang }) {
  const t = ui(lang)
  const rows = p.mix || p.distances
  if (!rows) return null
  const max = Math.max(...rows.map((r) => r.n))
  const nf = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB')
  return (
    <div className="chart">
      <h2>{p.mix ? t.mixTitle : t.distTitle}</h2>
      <ul>
        {rows.map((r) => (
          <li key={r.label.fr}>
            <span>{tr(r.label, lang)}</span>
            <strong>{p.mix ? nf.format(r.n) : `≈ ${nf.format(r.n)} km`}</strong>
            <i style={{ width: `${(r.n / max) * 100}%` }} />
          </li>
        ))}
      </ul>
      {p.distances && <p className="small">{t.distNote}</p>}
    </div>
  )
}
