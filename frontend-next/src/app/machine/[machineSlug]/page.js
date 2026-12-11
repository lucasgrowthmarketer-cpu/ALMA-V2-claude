export const dynamic = "force-dynamic";
import { notFound } from 'next/navigation';
import machinesData from '@/data/machines.json';
import MachinePageClient from '@/components/pages/MachinePageClient';
import FilAriane from '@/components/FilAriane';
import { getSeoMachine } from '@/data/seoMachines';
import { faqJsonLd } from '@/components/FaqList';
import { metaPour, pageDuRegistre } from '@/lib/seo';
import { BASE_URL } from '@/content/seo/site';
import { nomMarque } from '@/content/seo/marques';
export function generateStaticParams() {
  return machinesData.map((m) => ({ machineSlug: m.slug }));
}
export async function generateMetadata({ params: p }) {
  const params = await p;
  const machine = machinesData.find(m => m.slug === params.machineSlug);
  if (!machine) return {};
  return metaPour(`/machine/${params.machineSlug}`, { image: machine.photo });
}
export default async function MachinePage({ params: p }) {
  const params = await p;
  const machine = machinesData.find(m => m.slug === params.machineSlug);
  if (!machine) notFound();
  const marque = nomMarque(machine.fabricant_slug, machine.fabricant);
  // Product sans offre : ni prix ni disponibilité publiés (cahier SEO, lot 0, point 5).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": machine.designation,
    "description": pageDuRegistre(`/machine/${machine.slug}`)?.description || machine.type,
    "brand": { "@type": "Brand", "name": marque },
    "manufacturer": { "@type": "Organization", "name": marque },
    "category": machine.type || machine.sous_categorie,
    "url": `${BASE_URL}/machine/${machine.slug}`,
    ...(machine.photo ? { "image": `${BASE_URL}${machine.photo}` } : {}),
  };
  const seo = getSeoMachine(params.machineSlug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {seo?.faq && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(seo.faq)) }} />
      )}
      <FilAriane
        visible={false}
        items={[
          { nom: 'Marques', href: '/marques' },
          { nom: marque, href: `/marque/${machine.fabricant_slug}` },
          { nom: machine.modele || machine.designation, href: `/machine/${machine.slug}` },
        ]}
      />
      <MachinePageClient machineSlug={params.machineSlug} />
    </>
  );
}
