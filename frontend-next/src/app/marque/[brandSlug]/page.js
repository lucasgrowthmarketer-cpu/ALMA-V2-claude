export const dynamic = "force-dynamic";
import { notFound } from 'next/navigation';
import brandsSimple from '@/data/brands_simple.json';
import BrandPageClient from '@/components/pages/BrandPageClient';
import machinesData from '@/data/machines.json';
import { getSeoMarque } from '@/data/seoMarques';
import { faqJsonLd } from '@/components/FaqList';
import fs from 'fs';
import path from 'path';
function getDesc() {
  const f = path.join(process.cwd(), 'public', 'brandDescriptions.json');
  return JSON.parse(fs.readFileSync(f, 'utf8'));
}
export function generateStaticParams() {
  return brandsSimple.map((b) => ({ brandSlug: b.slug }));
}
export async function generateMetadata({ params: p }) {
  const params = await p;
  const brand = brandsSimple.find(b => b.slug === params.brandSlug);
  if (!brand) return {};
  const d = getDesc()[params.brandSlug];
  const seo = getSeoMarque(params.brandSlug);
  const canonical = `/marque/${params.brandSlug}`;
  if (seo) {
    return {
      title: { absolute: seo.title },
      description: seo.description,
      alternates: { canonical },
      openGraph: { title: seo.title, description: seo.description, url: canonical },
    };
  }
  return { title: d?.metaTitle || `Machines ${brand.nom}`, alternates: { canonical } };
}
export default async function BrandPage({ params: p }) {
  const params = await p;
  const brand = brandsSimple.find(b => b.slug === params.brandSlug);
  if (!brand) notFound();
  const d = getDesc()[params.brandSlug];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Brand",
    "name": brand.nom,
    "description": d?.fullDescription || brand.description,
    "url": `https://www.alma-machines-outils.fr/marque/${brand.slug}`,
  };
  const seo = getSeoMarque(params.brandSlug);
  const BASE = 'https://www.alma-machines-outils.fr';
  // CollectionPage + ItemList de Product sans offre (cahier SEO 3.2), + fil d'Ariane
  const collectionLd = seo && {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: seo.h1,
    url: `${BASE}/marque/${brand.slug}`,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: 'Marques', item: `${BASE}/marques` },
        { '@type': 'ListItem', position: 3, name: brand.nom, item: `${BASE}/marque/${brand.slug}` },
      ],
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: machinesData
        .filter((m) => m.fabricant_slug === brand.slug)
        .map((m, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            name: m.designation,
            brand: { '@type': 'Brand', name: m.fabricant },
            category: m.type,
            url: `${BASE}/machine/${m.slug}`,
            ...(m.photo ? { image: `${BASE}${m.photo}` } : {}),
          },
        })),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {seo && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
      )}
      {seo?.faq && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(seo.faq)) }} />
      )}
      <BrandPageClient brandSlug={params.brandSlug} />
    </>
  );
}
