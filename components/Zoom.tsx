import type { ReactNode } from 'react'

// Agrandissement d'image sans JavaScript : attribut HTML `popover`
// (fermeture par la croix, la touche Échap ou un clic à côté).
export default function Zoom({ id, src, alt, open, close, children }: { id: string; src: string; alt: string; open: string; close: string; children: ReactNode }) {
  return (
    <>
      <button type="button" className="zoom" popoverTarget={id} aria-label={`${open} : ${alt}`}>{children}</button>
      <div id={id} popover="auto" className="lightbox" role="dialog" aria-label={alt}>
        <img src={src} alt={alt} loading="lazy" />
        <p>{alt}</p>
        <button type="button" className="btn btn-gold" popoverTarget={id} popoverTargetAction="hide">{close}</button>
      </div>
    </>
  )
}
