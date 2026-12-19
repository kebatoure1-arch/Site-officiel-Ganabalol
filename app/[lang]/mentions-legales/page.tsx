import PageHero from '@/components/PageHero'
import { company, tr, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export const generateMetadata = async ({ params }: { params: Promise<{ lang: string }> }) => ({ title: ui((await params).lang as Lang).legalTitle })

export default async function Legal({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = ui(lang)
  const fr = lang === 'fr'
  return (
    <>
      <PageHero title={t.legalTitle} />
      <section className="band">
        <div className="wrap prose">
          <h2>{fr ? 'Éditeur du site' : 'Publisher'}</h2>
          <dl className="idlist">
            <div><dt>{fr ? 'Dénomination' : 'Name'}</dt><dd>{company.name}</dd></div>
            <div><dt>{fr ? 'Forme' : 'Legal form'}</dt><dd>{tr(company.form, lang)}</dd></div>
            <div><dt>{fr ? 'Capital' : 'Share capital'}</dt><dd>{company.capital}</dd></div>
            <div><dt>{fr ? 'Siège' : 'Registered office'}</dt><dd>{company.address}</dd></div>
            <div><dt>RCCM</dt><dd>{company.rccm}</dd></div>
            <div><dt>NINEA</dt><dd>{company.ninea}</dd></div>
            <div><dt>{fr ? 'Directeur de la publication' : 'Publication director'}</dt><dd>{company.manager}, {fr ? 'gérant' : 'managing partner'}</dd></div>
            <div><dt>{t.phoneL}</dt><dd>{company.phone}</dd></div>
            <div><dt>{t.emailL}</dt><dd>{company.email}</dd></div>
          </dl>
          <h2>{fr ? 'Hébergement' : 'Hosting'}</h2>
          <p>{company.host}</p>
          <h2>{fr ? 'Propriété intellectuelle' : 'Intellectual property'}</h2>
          <p>{fr
            ? 'Les textes, illustrations, plans et logos de ce site appartiennent à la SCI GANABALOL ou à ses partenaires, qui en ont autorisé l’usage. Toute reproduction sans accord écrit est interdite.'
            : 'The texts, illustrations, plans and logos on this site belong to SCI GANABALOL or to its partners, who have authorised their use. Any reproduction without written consent is prohibited.'}</p>
          <h2>{fr ? 'Informations non contractuelles' : 'Non-contractual information'}</h2>
          <p>{t.disclaimer}</p>
        </div>
      </section>
    </>
  )
}
