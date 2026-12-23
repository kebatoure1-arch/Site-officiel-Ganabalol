import Parcels from './Parcels'

export default function PageHero({ title, lead, crumb }: { title: string; lead?: string; crumb?: string }) {
  return (
    <section className="page-hero">
      <Parcels />
      <div className="wrap">
        {crumb && <p className="crumb">{crumb}</p>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  )
}
