export const dynamic = "force-dynamic";
import { notFound } from 'next/navigation';
import machinesData from '@/data/machines.json';
import MachinePageClient from '@/components/pages/MachinePageClient';
import { getSeoMachine } from '@/data/seoMachines';
import { faqJsonLd } from '@/components/FaqList';
export function generateStaticParams() {
  return machinesData.map((m) => ({ machineSlug: m.slug }));
}
export async function generateMetadata({ params: p }) {
  const params = await p;
  const machine = machinesData.find(m => m.slug === params.machineSlug);
  if (!machine) return {};
  const seo = getSeoMachine(params.machineSlug);
  const canonical = `/machine/${params.machineSlug}`;
  if (seo) {
    return {
      title: { absolute: seo.title },
      description: seo.description,
      alternates: { canonical },
      openGraph: { title: seo.title, description: seo.description, url: canonical },
    };
  }
  return { title: `${machine.designation} - ${machine.type}`, alternates: { canonical } };
}
export default async function MachinePage({ params: p }) {
  const params = await p;
  const machine = machinesData.find(m => m.slug === params.machineSlug);
  if (!machine) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": machine.designation,
    "description": machine.description,
    "brand": { "@type": "Brand", "name": machine.fabricant },
    "category": machine.sous_categorie,
    "image": machine.photo ? `https://www.alma-machines-outils.fr${machine.photo}` : undefined,
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "priceCurrency": "EUR",
      "seller": { "@type": "Organization", "name": "Alma Machines-Outils" }
    }
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {getSeoMachine(params.machineSlug)?.faq && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(getSeoMachine(params.machineSlug).faq)) }} />
      )}
      <MachinePageClient machineSlug={params.machineSlug} />
    </>
  );
}
