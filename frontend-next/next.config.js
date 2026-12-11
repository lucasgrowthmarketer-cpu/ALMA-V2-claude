/** @type {import('next').NextConfig} */
const BACKEND_URL = process.env.BACKEND_URL || 'https://alma-v2-claude-production-a977.up.railway.app';

const nextConfig = {
  output: 'standalone',
  async rewrites() {
    return [
      // Proxifie les appels API du site vers le backend FastAPI (same-origin, pas de CORS)
      { source: '/api/:path*', destination: `${BACKEND_URL}/api/:path*` },
    ];
  },
  async redirects() {
    return [
      // Installation anonymisée à la demande du client (15/10/2026)
      { source: '/installations/petras-pourrieres-centre-usinage-hartford-lg1000', destination: '/installations/var-centre-usinage-hartford-lg1000', permanent: true },
      // Lot 0 (11/12/2026) : fiches en double (une par gamme) fusionnées dans la fiche sans suffixe
      { source: '/machine/thiel-multi-chaudronnerie', destination: '/machine/thiel-multi', statusCode: 301 },
      { source: '/machine/thiel-jumbo-chaudronnerie', destination: '/machine/thiel-jumbo', statusCode: 301 },
      { source: '/machine/thiel-modul-chaudronnerie', destination: '/machine/thiel-modul', statusCode: 301 },
      { source: '/machine/thiel-resto-chaudronnerie', destination: '/machine/thiel-resto', statusCode: 301 },
      { source: '/machine/thiel-plato-chaudronnerie', destination: '/machine/thiel-plato', statusCode: 301 },
      { source: '/machine/thiel-ultra-chaudronnerie', destination: '/machine/thiel-ultra', statusCode: 301 },
      { source: '/machine/thiel-combi-chaudronnerie', destination: '/machine/thiel-combi', statusCode: 301 },
      { source: '/machine/thiel-verto-chaudronnerie', destination: '/machine/thiel-verto', statusCode: 301 },
      { source: '/machine/thiel-traco-chaudronnerie', destination: '/machine/thiel-traco', statusCode: 301 },
      { source: '/machine/cincinnati-perceuse-a-colonne-usinage', destination: '/machine/cincinnati-perceuse-a-colonne', statusCode: 301 },
      { source: '/machine/cincinnati-perceuse-automatique-usinage', destination: '/machine/cincinnati-perceuse-automatique', statusCode: 301 },
      { source: '/machine/cincinnati-perceuse-d-etabli-usinage', destination: '/machine/cincinnati-perceuse-d-etabli', statusCode: 301 },
      // Lot 0 (11/12/2026) : pages villes sans contenu
      { source: '/machines-outils/cannes', destination: '/machines-outils/nice', statusCode: 301 },
      { source: '/machines-outils/digne-les-bains', destination: '/machines-outils/aix-en-provence', statusCode: 301 },
      { source: '/gamme-usinage', destination: '/gamme/usinage', permanent: true },
      { source: '/gamme-chaudronnerie', destination: '/gamme/chaudronnerie', permanent: true },
      { source: '/gamme-tolerie', destination: '/gamme/tolerie', permanent: true },
      { source: '/gamme-menuiserie', destination: '/gamme/menuiserie', permanent: true },
      { source: '/a-propos-de', destination: '/a-propos', permanent: true },
      { source: '/a-propos-de/', destination: '/a-propos', permanent: true },
      { source: '/ci-dessous-la-brochure-generale', destination: '/brochures', permanent: true },
      { source: '/ci-dessous-la-brochure-generale/', destination: '/brochures', permanent: true },
      { source: '/brochure', destination: '/brochures', permanent: true },
      { source: '/brochure/', destination: '/brochures', permanent: true },
      { source: '/contactez-nous', destination: '/contact', permanent: true },
      { source: '/contactez-nous/', destination: '/contact', permanent: true },
      { source: '/contact-2', destination: '/contact', permanent: true },
      { source: '/nos-partenaires', destination: '/partenaires', permanent: true },
      { source: '/nos-partenaires/', destination: '/partenaires', permanent: true },
      { source: '/accueil', destination: '/', permanent: true },
      { source: '/home', destination: '/', permanent: true },
      { source: '/feed', destination: '/blog', permanent: true },
      { source: '/feed/', destination: '/blog', permanent: true },
      { source: '/wp-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
    ];
  },
};

module.exports = nextConfig;
