// Toutes les données publiques du site. Une seule source : modifier ici.
// Règle : aucun chiffre n'est publié sans validation de la SCI.

export const LANGS = ['fr', 'en'] as const
export type Lang = (typeof LANGS)[number]
export type T = { fr: string; en: string }
export const tr = (t: T, lang: Lang) => t[lang]

export const company = {
  name: 'SCI GANABALOL',
  form: { fr: 'Société civile immobilière', en: 'Real estate company (SCI)' },
  tagline: { fr: 'Des opportunités immobilières sans frontières', en: 'Real estate opportunities without borders' },
  founded: 2000,
  rccm: 'SN DKR 2013 B 19468',
  ninea: '0044943933',
  manager: 'M. Djiby Abdoulaye DIENG',
  capital: '[À COMPLÉTER] FCFA',
  address: 'Fann Hock, Lot 10, Dakar, Sénégal',
  phone: '+221 33 815 99 17',
  phoneHref: 'tel:+221338159917',
  email: 'contact@ganabalol.sn',
  host: 'SYSTALINK, [adresse de l’hébergeur À COMPLÉTER]',
  mapUrl: 'https://www.openstreetmap.org/search?query=Fann%20Hock%2C%20Dakar',
}

export type Expertise = {
  slug: string
  title: T
  short: T
  intro: T
  points: { title: T; text: T }[]
}

export const expertises: Expertise[] = [
  {
    slug: 'developpement-foncier',
    title: { fr: 'Développement foncier', en: 'Land development' },
    short: {
      fr: 'Identifier, sécuriser et régulariser de grandes assiettes foncières.',
      en: 'Identifying, securing and regularising large land holdings.',
    },
    intro: {
      fr: 'Tout projet immobilier solide commence par un foncier sûr. La SCI GANABALOL repère les terrains à fort potentiel sur les axes de croissance du Sénégal, vérifie leur situation juridique et conduit leur régularisation jusqu’à un titre exploitable.',
      en: 'Every sound real estate project starts with secure land. SCI GANABALOL locates high-potential sites along Senegal’s growth corridors, checks their legal status and carries out their regularisation up to a usable title.',
    },
    points: [
      { title: { fr: 'Prospection et analyse', en: 'Sourcing and analysis' }, text: { fr: 'Repérage des sites, accessibilité, vocation des sols, potentiel de valorisation.', en: 'Site sourcing, access, zoning, value potential.' } },
      { title: { fr: 'Vérifications juridiques', en: 'Legal due diligence' }, text: { fr: 'Titres fonciers, NICAD, délibérations, autorisations de lotir, état des droits.', en: 'Land titles, NICAD, council decisions, subdivision permits, status of rights.' } },
      { title: { fr: 'Bornage et levés', en: 'Surveying' }, text: { fr: 'Levés topographiques et bornages contradictoires pour arrêter les superficies.', en: 'Topographic surveys and joint boundary marking to fix the exact area.' } },
      { title: { fr: 'Régularisation', en: 'Regularisation' }, text: { fr: 'Accompagnement des procédures et indemnisation des impenses.', en: 'Handling procedures and compensation of occupants’ improvements.' } },
    ],
  },
  {
    slug: 'amenagement-promotion',
    title: { fr: 'Aménagement et promotion immobilière', en: 'Planning and property development' },
    short: {
      fr: 'Lotir, viabiliser et construire des cités résidentielles durables.',
      en: 'Subdividing, servicing and building sustainable residential communities.',
    },
    intro: {
      fr: 'La SCI GANABALOL transforme le foncier en quartiers à vivre : plan de masse, viabilisation, logements et équipements. Chaque programme est porté par une société de projet dédiée et réalisé avec des constructeurs de référence.',
      en: 'SCI GANABALOL turns land into places to live: master plan, servicing, homes and amenities. Each programme is carried by a dedicated project company and built with leading contractors.',
    },
    points: [
      { title: { fr: 'Lotissement et viabilisation', en: 'Subdivision and servicing' }, text: { fr: 'Voirie, assainissement, réseaux d’eau et d’électricité.', en: 'Roads, drainage, water and power networks.' } },
      { title: { fr: 'Logements clés en main', en: 'Turnkey homes' }, text: { fr: 'Villas et appartements vendus en VEFA, livrés par phases.', en: 'Villas and apartments sold off-plan (VEFA), delivered in phases.' } },
      { title: { fr: 'Habitat durable', en: 'Sustainable housing' }, text: { fr: 'Énergie solaire, éclairage public solaire, sécurité électronique, démarche EDGE.', en: 'Solar power, solar street lighting, electronic security, EDGE approach.' } },
      { title: { fr: 'Équipements de proximité', en: 'Community amenities' }, text: { fr: 'Mosquée, espaces sportifs, commerces, services.', en: 'Mosque, sports areas, shops, services.' } },
    ],
  },
  {
    slug: 'montage-financement',
    title: { fr: 'Montage et financement de projets', en: 'Project structuring and finance' },
    short: {
      fr: 'Réunir partenaires techniques, assureurs et banques autour de chaque opération.',
      en: 'Bringing contractors, insurers and banks together around each project.',
    },
    intro: {
      fr: 'La SCI GANABALOL structure ses opérations avec des partenaires qui apportent la construction, la garantie et le financement, et facilite l’accès au crédit pour les acquéreurs, au Sénégal comme dans la diaspora.',
      en: 'SCI GANABALOL structures its projects with partners who bring construction, guarantees and finance, and eases access to mortgages for buyers in Senegal and in the diaspora.',
    },
    points: [
      { title: { fr: 'Co-promotion', en: 'Co-development' }, text: { fr: 'Apport du foncier et partage des lots ou de la marge avec un aménageur.', en: 'Land contribution and sharing of plots or margin with a developer.' } },
      { title: { fr: 'Sociétés de projet', en: 'Project companies' }, text: { fr: 'Un véhicule dédié par programme, comptes séquestres, reporting.', en: 'One dedicated vehicle per programme, escrow accounts, reporting.' } },
      { title: { fr: 'Financement bancaire', en: 'Bank finance' }, text: { fr: 'Crédit promoteur, garanties d’achèvement, assurances.', en: 'Developer loans, completion guarantees, insurance.' } },
      { title: { fr: 'Crédit acquéreur', en: 'Buyer mortgages' }, text: { fr: 'Prêt immobilier jusqu’à 20 ans auprès de nos banques partenaires, sous réserve d’acceptation.', en: 'Home loans up to 20 years with our partner banks, subject to approval.' } },
    ],
  },
]

export type Project = {
  slug: string
  name: string
  place: T
  status: T
  area: string
  summary: T
  body: T[]
  facts: { label: T; value: T }[]
  mix?: { label: T; n: number }[] // répartition des lots
  distances?: { label: T; n: number }[] // km à vol d'oiseau
  features?: T[]
  plans?: { src: string; caption: T }[]
  mapUrl: string
  art: 'lake' | 'port' | 'plain'
}

export const projects: Project[] = [
  {
    slug: 'lac-city',
    name: 'Lac City',
    place: { fr: 'Lac Rose, commune de Sangalkam', en: 'Lac Rose, Sangalkam' },
    status: { fr: 'Pré-commercialisation à venir', en: 'Pre-sales opening soon' },
    area: '≈ 10 ha',
    summary: {
      fr: 'Une cité résidentielle fermée de 524 lots au bord du Lac Rose : villas, appartements, commerces et équipements.',
      en: 'A gated residential community of 524 units by Lac Rose: villas, apartments, shops and amenities.',
    },
    body: [
      {
        fr: 'Lac City réunit sur 241 parcelles des villas F4 à F6, des appartements en immeubles R+4 et R+10, des boutiques en pied d’immeuble et un centre commercial. Le programme sera livré en trois phases sur 48 mois et vise la certification EDGE de la SFI (Groupe Banque mondiale).',
        en: 'Lac City brings together, on 241 plots, F4 to F6 villas, apartments in 4- and 10-storey buildings, ground-floor shops and a shopping centre. It will be delivered in three phases over 48 months and targets IFC EDGE certification (World Bank Group).',
      },
      {
        fr: 'Les villas sont bâties sur des parcelles de 250 m² (12,5 m × 20 m). Chaque logement est équipé d’un kit solaire, de la domotique et d’une sécurité électronique ; les rues sont éclairées par des lampadaires solaires.',
        en: 'Villas stand on 250 m² plots (12.5 m × 20 m). Each home has a solar kit, home automation and electronic security; streets are lit by solar lamps.',
      },
    ],
    facts: [
      { label: { fr: 'Lots', en: 'Units' }, value: { fr: '524', en: '524' } },
      { label: { fr: 'Villas F4 à F6', en: 'F4–F6 villas' }, value: { fr: '215', en: '215' } },
      { label: { fr: 'Appartements R+10', en: '10-storey apartments' }, value: { fr: '208 (4 immeubles)', en: '208 (4 buildings)' } },
      { label: { fr: 'Appartements R+4', en: '4-storey apartments' }, value: { fr: '80 (4 immeubles)', en: '80 (4 buildings)' } },
      { label: { fr: 'Boutiques', en: 'Shops' }, value: { fr: '20 + 1 centre commercial', en: '20 + 1 shopping centre' } },
      { label: { fr: 'Livraison', en: 'Delivery' }, value: { fr: '3 phases sur 48 mois', en: '3 phases over 48 months' } },
      { label: { fr: 'Prix', en: 'Prices' }, value: { fr: 'Sur demande', en: 'On request' } },
    ],
    mix: [
      { label: { fr: 'Villas F4 à F6', en: 'F4–F6 villas' }, n: 215 },
      { label: { fr: 'Appartements R+10', en: '10-storey apartments' }, n: 208 },
      { label: { fr: 'Appartements R+4', en: '4-storey apartments' }, n: 80 },
      { label: { fr: 'Boutiques et centre commercial', en: 'Shops and shopping centre' }, n: 21 },
    ],
    features: [
      { fr: 'Mosquée', en: 'Mosque' },
      { fr: 'Aire multisports', en: 'Multi-sports ground' },
      { fr: 'Club house', en: 'Club house' },
      { fr: 'Salle de sport', en: 'Gym' },
      { fr: 'Énergie solaire', en: 'Solar energy' },
      { fr: '8 bornes de recharge', en: '8 EV chargers' },
      { fr: 'Résidence fermée et sécurisée', en: 'Gated and secured' },
      { fr: 'Certification EDGE visée', en: 'EDGE certification targeted' },
    ],
    plans: [
      { src: '/img/plan-villa-rdc.png', caption: { fr: 'Villa type, rez-de-chaussée', en: 'Standard villa, ground floor' } },
      { src: '/img/plan-villa-etage.png', caption: { fr: 'Villa type, étage', en: 'Standard villa, upper floor' } },
      { src: '/img/plan-villa-terrasse.png', caption: { fr: 'Villa type, terrasse', en: 'Standard villa, roof terrace' } },
    ],
    mapUrl: 'https://www.openstreetmap.org/search?query=Lac%20Rose%2C%20S%C3%A9n%C3%A9gal',
    art: 'lake',
  },
  {
    slug: 'kiniabour',
    name: 'Site de Kiniabour',
    place: { fr: 'Kignabour, commune de Sindia', en: 'Kignabour, Sindia' },
    status: { fr: 'Programme en cours de définition', en: 'Programme being defined' },
    area: '92 ha 59 a',
    summary: {
      fr: 'Un site de 92 hectares au cœur du pôle du nouveau port de Ndayane, à proximité de l’AIBD et de l’autoroute.',
      en: 'A 92-hectare site at the heart of the new Ndayane port area, close to AIBD airport and the motorway.',
    },
    body: [
      {
        fr: 'Le site de Kiniabour s’étend sur 92 ha 59 a 30 ca, avec un plan de lotissement de 2 796 parcelles. Il se situe dans la zone d’influence du port en eau profonde de Ndayane, du hub aéroportuaire de l’AIBD et de l’autoroute Dakar – Mbour.',
        en: 'The Kiniabour site covers 92 ha 59 a 30 ca, with a subdivision plan of 2,796 plots. It lies within the catchment of the Ndayane deep-water port, AIBD airport and the Dakar – Mbour motorway.',
      },
      {
        fr: 'La SCI GANABALOL y prépare un programme de logements destiné en priorité aux salariés et aux entreprises du pôle portuaire et logistique.',
        en: 'SCI GANABALOL is preparing a housing programme there, aimed first at employees and companies of the port and logistics hub.',
      },
    ],
    facts: [
      { label: { fr: 'Superficie', en: 'Area' }, value: { fr: '92 ha 59 a 30 ca', en: '92 ha 59 a 30 ca' } },
      { label: { fr: 'Lotissement', en: 'Subdivision' }, value: { fr: '2 796 parcelles', en: '2,796 plots' } },
      { label: { fr: 'Port de Ndayane', en: 'Ndayane port' }, value: { fr: '≈ 5 km à vol d’oiseau', en: '≈ 5 km as the crow flies' } },
      { label: { fr: 'Autoroute A1', en: 'A1 motorway' }, value: { fr: '≈ 2,7 km (échangeur route de Popenguine)', en: '≈ 2.7 km (Popenguine road interchange)' } },
      { label: { fr: 'Aéroport AIBD', en: 'AIBD airport' }, value: { fr: '≈ 10 km à vol d’oiseau', en: '≈ 10 km as the crow flies' } },
    ],
    distances: [
      { label: { fr: 'Autoroute A1, échangeur de Popenguine', en: 'A1 motorway, Popenguine interchange' }, n: 2.7 },
      { label: { fr: 'Port de Ndayane', en: 'Ndayane port' }, n: 5 },
      { label: { fr: 'Aéroport AIBD', en: 'AIBD airport' }, n: 10 },
    ],
    mapUrl: 'https://www.openstreetmap.org/?mlat=14.5680&mlon=-17.0821#map=14/14.5680/-17.0821',
    art: 'port',
  },
  {
    slug: 'foncab',
    name: 'Programme FONCAB',
    place: { fr: 'Bambylor, département de Rufisque', en: 'Bambylor, Rufisque' },
    status: { fr: 'Convention signée, programme en préparation', en: 'Agreement signed, programme in preparation' },
    area: '90 ha',
    summary: {
      fr: 'Un foncier de 90 hectares titré à Bambylor, développé dans le cadre d’une convention avec le FONCAB.',
      en: 'A 90-hectare titled site in Bambylor, developed under an agreement with FONCAB.',
    },
    body: [
      {
        fr: 'Le programme porte sur un terrain de 90 ha objet d’un titre foncier, à Bambylor, sur l’axe Dakar – Lac Rose. Il est développé dans le cadre d’une convention entre la SCI GANABALOL et le FONCAB.',
        en: 'The programme covers a 90-hectare titled plot in Bambylor, on the Dakar – Lac Rose axis. It is developed under an agreement between SCI GANABALOL and FONCAB.',
      },
      {
        fr: 'Les typologies, le nombre de logements et le calendrier seront communiqués au lancement du programme.',
        en: 'Unit types, number of homes and schedule will be announced when the programme launches.',
      },
    ],
    facts: [
      { label: { fr: 'Superficie', en: 'Area' }, value: { fr: '90 ha', en: '90 ha' } },
      { label: { fr: 'Statut foncier', en: 'Land status' }, value: { fr: 'Titre foncier', en: 'Land title' } },
      { label: { fr: 'Cadre', en: 'Framework' }, value: { fr: 'Convention avec le FONCAB', en: 'Agreement with FONCAB' } },
    ],
    mapUrl: 'https://www.openstreetmap.org/search?query=Bambylor%2C%20S%C3%A9n%C3%A9gal',
    art: 'plain',
  },
]

// Logos : déposer le fichier officiel fourni par chaque partenaire dans
// public/img/partenaires/<slug>.png (ou .svg, en changeant `logo`).
// Tant que `logo` est vide, le nom s'affiche à la place.
export const partners: { slug: string; name: string; role: T; logo?: string }[] = [
  { slug: 'cse-immobilier', name: 'CSE Immobilier', role: { fr: 'Aménagement et construction', en: 'Development and construction' }, logo: '/img/partenaires/cse-immobilier.png' },
  { slug: 'sicap', name: 'SICAP', role: { fr: 'Partenaire technique et commercial', en: 'Technical and sales partner' }, logo: '/img/partenaires/sicap.png' },
  { slug: 'delta-sa', name: 'Delta SA', role: { fr: 'Partenaire technique', en: 'Technical partner' }, logo: '/img/partenaires/delta-sa.png' },
  { slug: 'bimao', name: 'BIMAO', role: { fr: 'Banque : garanties et crédit acquéreur', en: 'Bank: guarantees and buyer mortgages' }, logo: '/img/partenaires/bimao.png' },
  { slug: 'sonam', name: 'SONAM Assurances', role: { fr: 'Assurances et garanties', en: 'Insurance and guarantees' }, logo: '/img/partenaires/sonam.png' },
  { slug: 'sonac', name: 'SONAC', role: { fr: 'Garanties', en: 'Guarantees' }, logo: '/img/partenaires/sonac.png' },
  { slug: 'globelink', name: 'Globelink Holding', role: { fr: 'Partenaire international : logistique, mines, investissement et énergie propre', en: 'International partner: logistics, mining, investment and clean energy' }, logo: '/img/partenaires/globelink.png' },
]

export const news: { slug: string; date: T; title: T; text: T; tag: T; photo?: string }[] = [
  {
    slug: 'convention-sonam-sonac',
    photo: '/img/partenariats/convention-sonam-sonac-1.jpg',
    date: { fr: 'Décembre 2026', en: 'December 2026' },
    tag: { fr: 'Partenariat', en: 'Partnership' },
    title: { fr: 'Convention de partenariat avec SONAM Assurances et la SONAC', en: 'Partnership agreement with SONAM Assurances and SONAC' },
    text: {
      fr: 'La SCI GANABALOL a signé avec SONAM Assurances et la SONAC une convention qui couvre ses programmes immobiliers.',
      en: 'SCI GANABALOL has signed an agreement with SONAM Assurances and SONAC covering its real estate programmes.',
    },
  },
  {
    slug: 'protocole-cse-immobilier',
    date: { fr: '2026', en: '2026' },
    tag: { fr: 'Partenariat', en: 'Partnership' },
    title: { fr: 'Protocole d’accord avec CSE Immobilier', en: 'Memorandum of understanding with CSE Immobilier' },
    text: {
      fr: 'Les deux sociétés étudient ensemble le développement de plusieurs sites de la SCI GANABALOL dans les régions de Dakar et de Thiès.',
      en: 'The two companies are jointly studying the development of several SCI GANABALOL sites in the Dakar and Thiès regions.',
    },
  },
]

// Photos du volet partenariats. Les personnes ne sont pas nommées.
export const partnershipPhotos: { src: string; w: number; h: number; caption: T }[] = [
  {
    src: '/img/partenariats/convention-sonam-sonac-1.jpg', w: 1200, h: 900,
    caption: { fr: 'Signature de la convention avec SONAM Assurances et la SONAC, décembre 2026', en: 'Signing of the agreement with SONAM Assurances and SONAC, December 2026' },
  },
  {
    src: '/img/partenariats/convention-sonam-sonac-2.jpg', w: 1200, h: 900,
    caption: { fr: 'Séance de signature de la convention SCI GANABALOL, SONAM Assurances et SONAC', en: 'Signing session of the SCI GANABALOL, SONAM Assurances and SONAC agreement' },
  },
  {
    src: '/img/partenariats/mission-chine-1.jpg', w: 1200, h: 900,
    caption: { fr: 'Au siège de Globelink Holding en Chine, partenaire international en logistique, mines, investissement et énergie propre', en: 'At Globelink Holding headquarters in China, our international partner in logistics, mining, investment and clean energy' },
  },
  {
    src: '/img/partenariats/mission-chine-2.jpg', w: 1200, h: 900,
    caption: { fr: 'Séance de travail avec Globelink Holding en Chine', en: 'Working session with Globelink Holding in China' },
  },
]
