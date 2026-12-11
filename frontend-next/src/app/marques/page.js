export const dynamic = "force-dynamic";
import BrandsPageClient from '@/components/pages/BrandsPageClient';
import FilAriane from '@/components/FilAriane';
import { metaPour, nbMarques } from '@/lib/seo';

export const metadata = metaPour('/marques');

export default function BrandsPage() {
  return (
    <>
      <FilAriane items={[{ nom: 'Marques', href: '/marques' }]} />
      <BrandsPageClient nbMarques={nbMarques} />
    </>
  );
}
