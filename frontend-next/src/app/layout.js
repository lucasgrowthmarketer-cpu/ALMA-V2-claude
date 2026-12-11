import './globals.css';
import Script from 'next/script';
import HeaderWrapper from '@/components/pages/HeaderWrapper';
import FooterWrapper from '@/components/pages/FooterWrapper';
import SiteCursor from '@/components/SiteCursor';
import brandsSimple from '@/data/brands_simple.json';
import { organisationJsonLd, BASE_URL, SITE_NAME } from '@/content/seo/site';

// Chaque page définit ses propres title, description et canonical (src/lib/seo.js).
export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Machines-outils neuves à Marseille, PACA et Occitanie | ALMA',
    template: '%s | ALMA',
  },
  openGraph: { type: 'website', locale: 'fr_FR', siteName: SITE_NAME },
  robots: { index: true, follow: true },
};
// Bloc Organization + LocalBusiness global (@id stable, référencé par les autres pages).
const jsonLd = organisationJsonLd({ nbMarques: brandsSimple.length });
export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-sans">
        <SiteCursor />
        <div className="App">
          <div className="flex flex-col min-h-screen">
            <HeaderWrapper />
            <main className="flex-grow">{children}</main>
            <FooterWrapper />
          </div>
        </div>
      </body>
    </html>
  );
}
