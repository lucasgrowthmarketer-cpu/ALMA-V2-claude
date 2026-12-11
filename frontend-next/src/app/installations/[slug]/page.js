export const dynamic = "force-dynamic";
import { notFound } from 'next/navigation';
import { installations, getInstallation } from '@/data/installations';
import InstallationDetailPageClient from '@/components/pages/InstallationDetailPageClient';
import FilAriane from '@/components/FilAriane';
import { metaPour, pageDuRegistre } from '@/lib/seo';
import { ORG_REF } from '@/content/seo/site';

const BASE = 'https://www.alma-machines-outils.fr';

export function generateStaticParams() {
  return installations.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params: p }) {
  const params = await p;
  const inst = getInstallation(params.slug);
  if (!inst) return {};
  return metaPour(`/installations/${inst.slug}`, { image: inst.photos?.[0]?.src, type: 'article' });
}

export default async function InstallationDetailPage({ params: p }) {
  const params = await p;
  const inst = getInstallation(params.slug);
  if (!inst) notFound();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: inst.titre,
      description: pageDuRegistre(`/installations/${inst.slug}`)?.description || inst.accroche,
      image: (inst.photos || []).map((ph) => `${BASE}${ph.src}`),
      ...(inst.client
        ? { about: { '@type': 'Organization', name: inst.client, address: { '@type': 'PostalAddress', addressLocality: inst.ville, addressRegion: inst.region, addressCountry: 'FR' } } }
        : {}),
      author: ORG_REF,
      publisher: ORG_REF,
      mainEntityOfPage: `${BASE}/installations/${inst.slug}`,
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FilAriane items={[{ nom: 'Installations récentes', href: '/installations' }, { nom: inst.titre, href: `/installations/${inst.slug}` }]} />
      <InstallationDetailPageClient installation={inst} />
    </>
  );
}
