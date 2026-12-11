export const dynamic = "force-dynamic";
import MentionsLegalesClient from '@/components/pages/MentionsLegalesClient';
import FilAriane from '@/components/FilAriane';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/mentions-legales');

export default function MentionsLegalesPage() {
  return (
    <>
      <FilAriane items={[{ nom: "Mentions légales", href: '/mentions-legales' }]} />
      <MentionsLegalesClient />
    </>
  );
}
