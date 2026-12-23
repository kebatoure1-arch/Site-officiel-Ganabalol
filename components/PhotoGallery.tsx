import { partnershipPhotos, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'
import Zoom from './Zoom'

export default function PhotoGallery({ lang, title }: { lang: Lang; title: string }) {
  const t = ui(lang)
  return (
    <div className="gallery-block">
      <h3>{title}</h3>
      <div className="gallery" tabIndex={0} role="group" aria-label={title}>
        {partnershipPhotos.map((p, i) => (
          <figure key={p.src}>
            <Zoom id={`photo-${i}`} src={p.src} alt={tr(p.caption, lang)} open={t.zoom} close={t.close}>
              <img src={p.src} alt="" width={p.w} height={p.h} loading="lazy" />
            </Zoom>
            <figcaption>{tr(p.caption, lang)}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
