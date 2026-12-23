// Présentation institutionnelle et modèles de villas (source : document
// « Présentation SCI GANABALOL », décembre 2026).
// Les prix n'y figurent pas : le document d'origine en donne deux pour la F4.
import type { T } from './data'

export const slogan: T = {
  fr: 'Bâtir durablement, aménager intelligemment, investir pour l’avenir.',
  en: 'Building to last, planning intelligently, investing for the future.',
}

export const brochure = { href: '/docs/presentation-sci-ganabalol.pdf', label: { fr: 'Télécharger la présentation (PDF)', en: 'Download the presentation (PDF, in French)' } as T }

export const vision: T = {
  fr: 'Devenir un acteur de référence de la construction, de l’aménagement foncier, de la viabilisation et du développement immobilier, en participant à la création de villes modernes, fonctionnelles, accessibles et durables.',
  en: 'To become a reference in construction, land planning, site servicing and property development, helping to create modern, functional, accessible and sustainable towns.',
}
export const mission: T = {
  fr: 'Concevoir, développer et réaliser des projets de construction et d’aménagement qui répondent aux besoins des populations, valorisent les espaces de vie et créent des opportunités d’investissement.',
  en: 'To design, develop and deliver construction and planning projects that meet people’s needs, enhance living spaces and create investment opportunities.',
}
export const ambition: T = {
  fr: 'Être un partenaire privilégié des projets structurants, de la valorisation du patrimoine foncier et de la modernisation du cadre de vie, pour des territoires mieux aménagés et mieux équipés.',
  en: 'To be a preferred partner for major projects, for enhancing land assets and modernising living environments, for better planned and better equipped areas.',
}

export const domains: { title: T; items: T[] }[] = [
  {
    title: { fr: 'Construction et bâtiment', en: 'Construction and buildings' },
    items: [
      { fr: 'Bâtiments résidentiels et commerciaux', en: 'Residential and commercial buildings' },
      { fr: 'Logements individuels et collectifs', en: 'Individual and collective housing' },
      { fr: 'Bâtiments administratifs et industriels', en: 'Administrative and industrial buildings' },
      { fr: 'Réhabilitation et rénovation, gros œuvre et second œuvre', en: 'Refurbishment and renovation, structural and finishing works' },
      { fr: 'Suivi et coordination des travaux', en: 'Works supervision and coordination' },
    ],
  },
  {
    title: { fr: 'Viabilisation foncière', en: 'Land servicing' },
    items: [
      { fr: 'Études et préparation de terrains à bâtir', en: 'Studies and preparation of building land' },
      { fr: 'Terrassement et nivellement', en: 'Earthworks and levelling' },
      { fr: 'Voiries et réseaux divers (VRD)', en: 'Roads and utility networks' },
      { fr: 'Assainissement et drainage', en: 'Sanitation and drainage' },
      { fr: 'Eau et électricité, avec les services compétents', en: 'Water and electricity, with the relevant utilities' },
      { fr: 'Voies d’accès et espaces de circulation', en: 'Access roads and circulation areas' },
    ],
  },
  {
    title: { fr: 'Aménagement du cadre de vie', en: 'Living environment' },
    items: [
      { fr: 'Lotissements et zones d’habitation', en: 'Subdivisions and residential areas' },
      { fr: 'Espaces publics et collectifs', en: 'Public and shared spaces' },
      { fr: 'Espaces verts et zones de détente', en: 'Green spaces and leisure areas' },
      { fr: 'Aménagement paysager et embellissement urbain', en: 'Landscaping and urban improvement' },
      { fr: 'Quartiers résidentiels modernes', en: 'Modern residential neighbourhoods' },
    ],
  },
  {
    title: { fr: 'Investissement et développement immobilier', en: 'Investment and property development' },
    items: [
      { fr: 'Identification et valorisation d’opportunités foncières', en: 'Identifying and enhancing land opportunities' },
      { fr: 'Montage et développement de projets', en: 'Project structuring and development' },
      { fr: 'Accompagnement des investisseurs et partenaires', en: 'Support for investors and partners' },
      { fr: 'Promotion immobilière', en: 'Property development' },
      { fr: 'Partenariats public-privé', en: 'Public-private partnerships' },
      { fr: 'Conseil en investissement immobilier', en: 'Property investment advice' },
    ],
  },
]

export const commitments: T[] = [
  { fr: 'Placer la satisfaction du client au cœur de nos priorités', en: 'Put client satisfaction at the heart of our priorities' },
  { fr: 'Garantir la qualité et la fiabilité de nos prestations', en: 'Guarantee the quality and reliability of our services' },
  { fr: 'Respecter les normes techniques et réglementaires en vigueur', en: 'Comply with current technical standards and regulations' },
  { fr: 'Assurer une gestion transparente et responsable des projets', en: 'Manage projects transparently and responsibly' },
  { fr: 'Promouvoir des infrastructures durables et accessibles', en: 'Promote sustainable and accessible infrastructure' },
  { fr: 'Développer des partenariats solides avec les acteurs publics et privés', en: 'Build strong partnerships with public and private players' },
]

export type Villa = {
  id: string; name: T; area: string; text: T
  facade: string; size: [number, number]
  rooms: T[]
  plans: { src: string; caption: T; size: [number, number] }[]
}
export const villas: Villa[] = [
  {
    id: 'f4', name: { fr: 'Villa F4', en: 'F4 villa' }, area: '100,81 m²',
    text: { fr: 'De plain-pied, avec patio intérieur, cour de service et garage.', en: 'Single-storey, with an inner patio, service yard and garage.' },
    facade: '/img/villas/f4-facade.jpg', size: [1080, 824],
    rooms: [
      { fr: '3 chambres, dont une suite parentale', en: '3 bedrooms, including a main suite' },
      { fr: 'Salon et espace familial', en: 'Living room and family area' },
      { fr: 'Cuisine et cour de service', en: 'Kitchen and service yard' },
      { fr: '3 salles d’eau', en: '3 bathrooms' },
      { fr: 'Patio et cour avant', en: 'Patio and front yard' },
      { fr: 'Garage et escalier vers la terrasse', en: 'Garage and stairs to the roof terrace' },
    ],
    plans: [{ src: '/img/villas/f4-plan.jpg', caption: { fr: 'Villa F4, plan du rez-de-chaussée', en: 'F4 villa, ground-floor plan' }, size: [806, 1080] }],
  },
  {
    id: 'f5', name: { fr: 'Villa F5', en: 'F5 villa' }, area: '185,33 m²',
    text: { fr: 'Sur deux niveaux, avec grande terrasse et balcon à l’étage.', en: 'On two levels, with a large terrace and a balcony upstairs.' },
    facade: '/img/villas/f5-facade.jpg', size: [809, 1080],
    rooms: [
      { fr: '4 chambres, deux par niveau', en: '4 bedrooms, two per level' },
      { fr: 'Suite parentale avec dressing à l’étage', en: 'Main suite with dressing room upstairs' },
      { fr: 'Séjour et un espace familial par niveau', en: 'Living room and a family area on each level' },
      { fr: 'Cuisine, véranda, patio et cour', en: 'Kitchen, veranda, patio and yard' },
      { fr: 'Terrasse de 30 m² et balcon de 14 m²', en: '30 m² terrace and 14 m² balcony' },
      { fr: 'Place de parking couverte', en: 'Covered parking space' },
    ],
    plans: [
      { src: '/img/villas/f5-rdc.jpg', caption: { fr: 'Villa F5, plan du rez-de-chaussée', en: 'F5 villa, ground-floor plan' }, size: [724, 1080] },
      { src: '/img/villas/f5-etage.jpg', caption: { fr: 'Villa F5, plan de l’étage', en: 'F5 villa, upper-floor plan' }, size: [724, 1080] },
    ],
  },
]

export const evolution: T[] = [
  { fr: 'Fondations et ossature dimensionnées pour l’étage futur', en: 'Foundations and frame sized for the future upper floor' },
  { fr: 'Raccordements techniques réservés dès la construction', en: 'Utility connections provided for from the start' },
  { fr: 'Espaces et ouvertures organisés pour accueillir l’extension', en: 'Rooms and openings arranged to receive the extension' },
  { fr: 'Modalités de raccordement définies à l’avance', en: 'Method for joining old and new defined in advance' },
]

export const methods: { title: T; text: T; img: string; size: [number, number] }[] = [
  {
    title: { fr: 'Construction traditionnelle', en: 'Traditional construction' },
    text: { fr: 'Structure en poteaux et poutres de béton armé, murs en briques pleines et creuses.', en: 'Reinforced concrete post-and-beam frame, with solid and hollow block walls.' },
    img: '/img/villas/structure-beton.jpg', size: [1168, 784],
  },
  {
    title: { fr: 'Construction moderne', en: 'Modern construction' },
    text: { fr: 'Béton armé associé à des panneaux de polystyrène avec treillis métallique et micro-béton projeté.', en: 'Reinforced concrete combined with polystyrene panels, steel mesh and sprayed micro-concrete.' },
    img: '/img/villas/panneaux-projetes.jpg', size: [1024, 1024],
  },
]
