export const dynamic = "force-dynamic";
import { notFound } from 'next/navigation';
import VilleSEOPageClient, { cities as villesContenu } from '@/components/pages/VilleSEOPageClient';
import FilAriane from '@/components/FilAriane';
import { faqJsonLd } from '@/components/FaqList';
import { villes } from '@/content/seo/pages';
import { metaPour } from '@/lib/seo';
import { BASE_URL, ORG_REF } from '@/content/seo/site';
export function generateStaticParams() {
  return Object.keys(villes).map((v) => ({ ville: v }));
}
export async function generateMetadata({ params: p }) {
  const params = await p;
  if (!villes[params.ville]) return {};
  return metaPour(`/machines-outils/${params.ville}`);
}
export default async function VilleSEOPage({ params: p }) {
  const params = await p;
  const ville = villes[params.ville];
  if (!ville) notFound();
  // La page renvoie au LocalBusiness global (@id) : une seule entreprise, une seule adresse.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": ville.title,
    "url": `${BASE_URL}/machines-outils/${params.ville}`,
    "about": ORG_REF,
    "spatialCoverage": { "@type": "City", "name": ville.nom },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {villesContenu[params.ville]?.faq && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(villesContenu[params.ville].faq)) }} />
      )}
      <FilAriane items={[{ nom: `Machines-outils à ${ville.nom}`, href: `/machines-outils/${params.ville}` }]} />
      <VilleSEOPageClient ville={params.ville} />
    </>
  );
}
