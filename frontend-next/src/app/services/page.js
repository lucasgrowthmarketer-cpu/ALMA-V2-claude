export const dynamic = "force-dynamic";
import ServicesPageClient from '@/components/pages/ServicesPageClient';
import FilAriane from '@/components/FilAriane';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/services');

export default function ServicesPage() {
  return (
    <>
      <FilAriane items={[{ nom: "Services", href: '/services' }]} />
      <ServicesPageClient />
    </>
  );
}
