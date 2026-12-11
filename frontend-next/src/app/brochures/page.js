export const dynamic = "force-dynamic";
import BrochuresPageClient from '@/components/pages/BrochuresPageClient';
import FilAriane from '@/components/FilAriane';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/brochures');

export default function BrochuresPage() {
  return (
    <>
      <FilAriane items={[{ nom: "Brochures et catalogues", href: '/brochures' }]} />
      <BrochuresPageClient />
    </>
  );
}
