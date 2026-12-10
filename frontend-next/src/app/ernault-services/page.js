export const dynamic = "force-dynamic";
import ErnaultServicesPageClient from '@/components/pages/ErnaultServicesPageClient';
import { faqJsonLd } from '@/components/FaqList';
import { ernaultFaq } from '@/data/services';

const title = 'Ernault Services : SAV machines-outils dans le Sud | ALMA';
const description =
  "Ernault Services assure le SAV des machines-outils vendues par ALMA : installation, hotline, réparation, pièces détachées. Intervention en PACA et Occitanie.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/ernault-services' },
  openGraph: { title, description, url: '/ernault-services' },
};

export default function ErnaultServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(ernaultFaq)) }} />
      <ErnaultServicesPageClient />
    </>
  );
}
