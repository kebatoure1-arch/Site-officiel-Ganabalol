import PageHero from '@/components/PageHero'
import ContactForm from '@/components/ContactForm'
import { company, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export const generateMetadata = async ({ params }: { params: Promise<{ lang: string }> }) => ({ title: ui((await params).lang as Lang).contactTitle })

export default async function Contact({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = ui(lang)
  return (
    <>
      <PageHero title={t.contactTitle} lead={t.contactLead} />
      <section className="band">
        <div className="wrap split">
          <aside className="mission">
            <dl className="idlist">
              <div><dt>{t.address}</dt><dd><a href={company.mapUrl} target="_blank" rel="noopener">{company.address}</a></dd></div>
              <div><dt>{t.phoneL}</dt><dd><a href={company.phoneHref}>{company.phone}</a></dd></div>
              <div><dt>{t.emailL}</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            </dl>
          </aside>
          <ContactForm lang={lang} />
        </div>
      </section>
    </>
  )
}
