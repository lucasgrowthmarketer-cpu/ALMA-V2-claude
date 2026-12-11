export const dynamic = "force-dynamic";
import ErnaultServicesPageClient from '@/components/pages/ErnaultServicesPageClient';
import FilAriane from '@/components/FilAriane';
import { faqJsonLd } from '@/components/FaqList';
import { ernaultFaq } from '@/data/services';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/ernault-services');

export default function ErnaultServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(ernaultFaq)) }} />
      <FilAriane items={[{ nom: 'Services', href: '/services' }, { nom: 'Ernault Services', href: '/ernault-services' }]} />
      <ErnaultServicesPageClient />
    </>
  );
}
