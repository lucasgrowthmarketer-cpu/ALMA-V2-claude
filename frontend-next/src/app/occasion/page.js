export const dynamic = "force-dynamic";
import OccasionPageClient from '@/components/pages/OccasionPageClient';
import FilAriane from '@/components/FilAriane';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/occasion');

export default function OccasionPage() {
  return (
    <>
      <FilAriane items={[{ nom: "Reprise de votre machine", href: '/occasion' }]} />
      <OccasionPageClient />
    </>
  );
}
