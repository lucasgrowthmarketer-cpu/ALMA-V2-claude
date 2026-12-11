export const dynamic = "force-dynamic";
import ArcaneGroupClient from '@/components/pages/ArcaneGroupClient';
import FilAriane from '@/components/FilAriane';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/arcane-group');

export default function ArcaneGroupPage() {
  return (
    <>
      <FilAriane items={[{ nom: "Arcane Group", href: '/arcane-group' }]} />
      <ArcaneGroupClient />
    </>
  );
}
