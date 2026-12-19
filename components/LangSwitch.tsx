'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Lang } from '@/lib/data'

export default function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const other: Lang = lang === 'fr' ? 'en' : 'fr'
  const path = usePathname() || `/${lang}/`
  const href = path.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`)
  return <Link className="lang" href={href} hrefLang={other} lang={other}>{label}</Link>
}
