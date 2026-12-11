export const dynamic = "force-dynamic";
import InstallationsPageClient from '@/components/pages/InstallationsPageClient';
import FilAriane from '@/components/FilAriane';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/installations');

export default function InstallationsPage() {
  return (
    <>
      <FilAriane items={[{ nom: "Installations récentes", href: '/installations' }]} />
      <InstallationsPageClient />
    </>
  );
}
