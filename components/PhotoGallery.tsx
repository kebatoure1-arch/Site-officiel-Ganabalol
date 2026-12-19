import { partnershipPhotos, tr, type Lang } from '@/lib/data'

export default function PhotoGallery({ lang, title }: { lang: Lang; title: string }) {
  return (
    <div className="gallery-block">
      <h3>{title}</h3>
      <div className="gallery" tabIndex={0} aria-label={title}>
        {partnershipPhotos.map((p) => (
          <figure key={p.src}>
            <img src={p.src} alt={tr(p.caption, lang)} width={p.w} height={p.h} loading="lazy" />
            <figcaption>{tr(p.caption, lang)}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
