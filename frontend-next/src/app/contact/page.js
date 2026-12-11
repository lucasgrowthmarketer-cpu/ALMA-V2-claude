export const dynamic = "force-dynamic";
import ContactPageClient from '@/components/pages/ContactPageClient';
import FilAriane from '@/components/FilAriane';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/contact');

export default function ContactPage() {
  return (
    <>
      <FilAriane items={[{ nom: "Contact", href: '/contact' }]} />
      <ContactPageClient />
    </>
  );
}
