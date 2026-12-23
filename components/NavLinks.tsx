'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'

export type NavItem = { label: string; href?: string; match?: string; sub?: { label: string; href: string }[] }

export function NavLinks({ items }: { items: NavItem[] }) {
  const path = usePathname() || ''
  const cur = (href: string) => (path === href ? 'page' as const : undefined)
  return (
    <ul className="nav-list">
      {items.map((it) =>
        it.sub ? (
          <li key={it.label} className="has-sub">
            <span tabIndex={0} className={it.match && path.startsWith(it.match) ? 'is-on' : ''}>{it.label}</span>
            <ul className="sub">
              {it.sub.map((s) => <li key={s.href}><Link href={s.href} aria-current={cur(s.href)}>{s.label}</Link></li>)}
            </ul>
          </li>
        ) : (
          <li key={it.label}><Link href={it.href!} aria-current={cur(it.href!)}>{it.label}</Link></li>
        ),
      )}
    </ul>
  )
}

// Menu mobile : se referme après un changement de page et avec Échap.
export function MobileMenu({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null)
  const path = usePathname()
  useEffect(() => { if (ref.current) ref.current.open = false }, [path])
  return (
    <details className="nav-mobile" ref={ref} onKeyDown={(e) => {
      if (e.key !== 'Escape' || !ref.current) return
      ref.current.open = false
      ref.current.querySelector('summary')?.focus()
    }}>
      <summary><span className="burger" aria-hidden="true" />{label}</summary>
      <nav aria-label={label}>{children}</nav>
    </details>
  )
}
