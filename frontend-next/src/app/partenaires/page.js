export const dynamic = "force-dynamic";
import PartenairesPageClient from '@/components/pages/PartenairesPageClient';
import FilAriane from '@/components/FilAriane';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/partenaires');

export default function PartenairesPage() {
  return (
    <>
      <FilAriane items={[{ nom: "Partenaires", href: '/partenaires' }]} />
      <PartenairesPageClient />
    </>
  );
}
