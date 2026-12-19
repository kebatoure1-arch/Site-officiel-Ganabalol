import PageHero from '@/components/PageHero'
import { company, type Lang } from '@/lib/data'
import { ui } from '@/lib/ui'

export const generateMetadata = async ({ params }: { params: Promise<{ lang: string }> }) => ({ title: ui((await params).lang as Lang).privacyTitle })

export default async function Privacy({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  const t = ui(lang)
  const fr = lang === 'fr'
  return (
    <>
      <PageHero title={t.privacyTitle} />
      <section className="band">
        <div className="wrap prose">
          {fr ? (
            <>
              <p>La SCI GANABALOL traite les données que vous lui transmettez par le formulaire de contact (nom, e-mail, téléphone, profil, message) dans le seul but de répondre à votre demande et de vous présenter ses programmes.</p>
              <h2>Base légale et cadre</h2>
              <p>Ces traitements reposent sur votre consentement et respectent la loi sénégalaise n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel. Déclaration auprès de la Commission de protection des données personnelles (CDP) : [n° À COMPLÉTER].</p>
              <h2>Durée de conservation</h2>
              <p>Les données sont conservées trois ans au plus après le dernier contact, puis supprimées.</p>
              <h2>Destinataires</h2>
              <p>Les données sont réservées à la SCI GANABALOL. Elles ne sont ni vendues ni cédées. Elles peuvent être transmises à une banque partenaire uniquement si vous le demandez, pour une étude de financement.</p>
              <h2>Vos droits</h2>
              <p>Vous pouvez accéder à vos données, les faire rectifier ou supprimer, et vous opposer à leur traitement en écrivant à {company.email}.</p>
              <h2>Cookies</h2>
              <p>Ce site ne dépose aucun cookie publicitaire.</p>
            </>
          ) : (
            <>
              <p>SCI GANABALOL processes the data you send through the contact form (name, email, phone, profile, message) solely to answer your request and present its programmes.</p>
              <h2>Legal basis</h2>
              <p>Processing is based on your consent and complies with Senegalese Law No. 2008-12 of 25 January 2008 on personal data protection. Declaration to the Personal Data Protection Commission (CDP): [no. TO BE COMPLETED].</p>
              <h2>Retention</h2>
              <p>Data is kept for at most three years after the last contact, then deleted.</p>
              <h2>Recipients</h2>
              <p>Data is reserved for SCI GANABALOL. It is never sold or transferred. It may be passed to a partner bank only at your request, for a financing study.</p>
              <h2>Your rights</h2>
              <p>You may access, correct or delete your data, and object to its processing, by writing to {company.email}.</p>
              <h2>Cookies</h2>
              <p>This site sets no advertising cookies.</p>
            </>
          )}
        </div>
      </section>
    </>
  )
}
