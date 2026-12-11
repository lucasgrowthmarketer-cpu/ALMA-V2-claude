export const dynamic = "force-dynamic";
import AboutPageClient from '@/components/pages/AboutPageClient';
import FilAriane from '@/components/FilAriane';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/a-propos');

export default function AboutPage() {
  return (
    <>
      <FilAriane items={[{ nom: "À propos", href: '/a-propos' }]} />
      <AboutPageClient />
    </>
  );
}
