export const dynamic = "force-dynamic";
import { notFound } from 'next/navigation';
import { services, getService } from '@/data/services';
import ServiceDetailPageClient from '@/components/pages/ServiceDetailPageClient';
import FilAriane from '@/components/FilAriane';
import { faqJsonLd } from '@/components/FaqList';
import { metaPour } from '@/lib/seo';
import { ORG_REF } from '@/content/seo/site';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params: p }) {
  const params = await p;
  const service = getService(params.slug);
  if (!service) return {};
  return metaPour(`/services/${service.slug}`, { image: service.heroImage });
}

export default async function ServiceDetailPage({ params: p }) {
  const params = await p;
  const service = getService(params.slug);
  if (!service) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.excerpt,
    "provider": [
      ORG_REF,
      { "@type": "Organization", "name": "Ernault Services", "memberOf": { "@type": "Organization", "name": "Arcane Group" } },
    ],
    "areaServed": "FR",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {service.faq && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(service.faq)) }} />
      )}
      <FilAriane items={[{ nom: 'Services', href: '/services' }, { nom: service.title, href: `/services/${service.slug}` }]} />
      <ServiceDetailPageClient service={service} />
    </>
  );
}
