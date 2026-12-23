'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { company, projects, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

// Envoi : si NEXT_PUBLIC_FORM_ENDPOINT est défini au build (Formspree, Getform,
// script PHP chez SYSTALINK…), le formulaire y est posté en JSON.
// Sinon, il ouvre la messagerie du visiteur avec le message pré-rempli.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || ''

export default function ContactForm({ lang, project }: { lang: Lang; project?: string }) {
  const t = ui(lang).form
  const req = <span className="req" aria-hidden="true"> *</span>
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'okApi' | 'err'>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.reportValidity()) return
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (data.website) return // piège anti-robot
    if (ENDPOINT) {
      setState('sending')
      try {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        if (!r.ok) throw new Error(String(r.status))
        setState('okApi')
        form.reset()
      } catch {
        setState('err')
      }
      return
    }
    const body = [`${t.name}: ${data.name}`, `${t.email}: ${data.email}`, `${t.phone}: ${data.phone || '-'}`, `${t.profile}: ${data.profile}`, `${t.subject}: ${data.subject}`, '', data.message].join('\n')
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`[Site] ${data.subject} - ${data.name}`)}&body=${encodeURIComponent(body)}`
    setState('ok')
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="form-row">
        <label><span>{t.name}{req}</span><input id="f-name" name="name" required autoComplete="name" maxLength={120} /></label>
        <label><span>{t.email}{req}</span><input id="f-email" name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      </div>
      <div className="form-row">
        <label>{t.phone}<input id="f-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
        <label><span>{t.profile}{req}</span>
          <select id="f-profile" name="profile" required defaultValue="">
            <option value="" disabled>—</option>
            {t.profiles.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      </div>
      <label>{t.subject}
        <select id="f-subject" name="subject" defaultValue={project || t.general}>
          <option>{t.general}</option>
          {projects.map((p) => <option key={p.slug}>{p.name}</option>)}
        </select>
      </label>
      <label><span>{t.message}{req}</span><textarea id="f-message" name="message" rows={5} required maxLength={3000} /></label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="check"><input id="f-consent" type="checkbox" name="consent" required /> <span>{t.consent}</span></label>
      <p className="small"><Link href={`/${lang}/confidentialite/`}>{ui(lang).privacyLink}</Link></p>
      <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}</button>
      <p role="status" className={`form-msg ${state === 'err' ? 'is-err' : ''}`}>
        {state === 'ok' ? t.ok : state === 'okApi' ? t.okApi : state === 'err' ? t.err : ''}
      </p>
    </form>
  )
}
