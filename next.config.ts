import type { NextConfig } from 'next'

// Site 100 % statique : `npm run build` produit le dossier `out/`,
// à déposer tel quel chez l'hébergeur (SYSTALINK).
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
