export const dynamic = "force-dynamic";
import PolitiqueConfidentialiteClient from '@/components/pages/PolitiqueConfidentialiteClient';
import FilAriane from '@/components/FilAriane';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/politique-confidentialite');

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <FilAriane items={[{ nom: "Politique de confidentialité", href: '/politique-confidentialite' }]} />
      <PolitiqueConfidentialiteClient />
    </>
  );
}
