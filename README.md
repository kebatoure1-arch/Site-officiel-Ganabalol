# Site web SCI GANABALOL

Site institutionnel bilingue (FR/EN), Next.js 16, export 100 % statique.
Structure inspirée de la navigation de cseimmobilier.sn (accueil, à propos, 3 expertises,
projets, actualités, contact). Aucun texte, image ni élément graphique de CSE n'est repris.

## Lancer en local
    npm install
    npm run dev        # http://localhost:3000/fr/

## Mettre en ligne chez SYSTALINK
    npm run build      # produit le dossier out/
Déposer **le contenu** de `out/` à la racine de l'hébergement de ganabalol.sn (FTP ou cPanel).
Aucun serveur Node n'est nécessaire. Activer HTTPS (certificat Let's Encrypt chez l'hébergeur).

## Modifier le contenu
- Projets, partenaires, actualités, coordonnées : `lib/data.ts`
- Textes de l'interface (FR et EN) : `lib/ui.ts`
- Couleurs et typographie : jetons en tête de `app/globals.css`
- Logos partenaires : `public/img/partenaires/<slug>.png`, puis `logo:` dans `lib/data.ts`

## Formulaire de contact
Par défaut, il ouvre la messagerie du visiteur vers contact@ganabalol.sn.
Pour un envoi direct, créer un point de réception (Formspree, Getform ou script PHP chez SYSTALINK)
et construire avec : `NEXT_PUBLIC_FORM_ENDPOINT=https://... npm run build`

## À compléter avant mise en ligne
- Capital social de la SCI
- Adresse de l'hébergeur SYSTALINK (mentions légales)
- N° de déclaration CDP (politique de confidentialité)
- FONCAB : n° du titre foncier, typologies, nombre de logements, calendrier
- Logos CSE Immobilier, SICAP, Delta SA (fichiers officiels)
- Rendus 3D, photos drone des sites (remplacent les illustrations vectorielles)
