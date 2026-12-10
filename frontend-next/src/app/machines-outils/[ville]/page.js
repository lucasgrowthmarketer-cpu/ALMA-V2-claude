export const dynamic = "force-dynamic";
import { notFound } from 'next/navigation';
import VilleSEOPageClient, { cities as villesContenu } from '@/components/pages/VilleSEOPageClient';
import { faqJsonLd } from '@/components/FaqList';
const cities = {
  'marseille': { nom: 'Marseille', region: '13' },
  'toulon': { nom: 'Toulon', region: '83' },
  'nice': { nom: 'Nice', region: '06' },
  'aix-en-provence': { nom: 'Aix-en-Provence', region: '13' },
  'montpellier': { nom: 'Montpellier', region: '34' },
  'avignon': { nom: 'Avignon', region: '84' },
  'nimes': { nom: 'Nimes', region: '30' },
  'gap': { nom: 'Gap', region: '05' },
  'digne-les-bains': { nom: 'Digne-les-Bains', region: '04' },
  'cannes': { nom: 'Cannes', region: '06' },
};
export function generateStaticParams() {
  return Object.keys(cities).map((v) => ({ ville: v }));
}
export async function generateMetadata({ params: p }) {
  const params = await p;
  const city = cities[params.ville];
  if (!city) return {};
  const seo = villesContenu[params.ville]?.seo;
  const canonical = `/machines-outils/${params.ville}`;
  if (seo) {
    return {
      title: { absolute: seo.title },
      description: seo.description,
      alternates: { canonical },
      openGraph: { title: seo.title, description: seo.description, url: canonical },
    };
  }
  return { title: `Machines-outils ${city.nom} (${city.region})`, alternates: { canonical } };
}
export default async function VilleSEOPage({ params: p }) {
  const params = await p;
  if (!cities[params.ville]) notFound();
  const city = cities[params.ville];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Alma Machines-Outils",
    "description": `Distributeur de machines-outils neuves a ${city.nom}`,
    "areaServed": { "@type": "City", "name": city.nom },
    "address": { "@type": "PostalAddress", "addressLocality": "Marseille", "postalCode": "13005", "addressCountry": "FR" },
    "telephone": "+33603315688",
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {villesContenu[params.ville]?.faq && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(villesContenu[params.ville].faq)) }} />
      )}
      <VilleSEOPageClient ville={params.ville} />
    </>
  );
}
