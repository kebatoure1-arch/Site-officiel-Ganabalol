import type { Metadata } from 'next'
import { Montserrat, Source_Sans_3 } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { LANGS, company, tr, type Lang } from '@/lib/data'
import '../globals.css'

const display = Montserrat({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display' })
const text = Source_Sans_3({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-text' })

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang
  return {
    metadataBase: new URL('https://ganabalol.sn'),
    title: { default: `SCI GANABALOL · ${tr(company.tagline, lang)}`, template: '%s · SCI GANABALOL' },
    description:
      lang === 'fr'
        ? 'SCI GANABALOL, développeur foncier et promoteur immobilier au Sénégal : Lac City au Lac Rose, site de Kiniabour près du port de Ndayane, programme FONCAB à Bambylor.'
        : 'SCI GANABALOL, land and property developer in Senegal: Lac City at Lac Rose, Kiniabour site near Ndayane port, FONCAB programme in Bambylor.',
    icons: { icon: '/img/logo-mark.png' },
    alternates: { languages: { fr: '/fr/', en: '/en/' } },
    openGraph: { siteName: 'SCI GANABALOL', locale: lang === 'fr' ? 'fr_SN' : 'en_US', type: 'website', images: ['/img/logo-ganabalol.png'] },
  }
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: company.name,
  url: 'https://ganabalol.sn',
  logo: 'https://ganabalol.sn/img/logo-ganabalol.png',
  telephone: company.phone,
  email: company.email,
  foundingDate: String(company.founded),
  address: { '@type': 'PostalAddress', streetAddress: 'Fann Hock, Lot 10', addressLocality: 'Dakar', addressCountry: 'SN' },
}

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang
  return (
    <html lang={lang} className={`${display.variable} ${text.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  )
}
