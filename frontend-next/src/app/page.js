export const dynamic = "force-dynamic";
import HomeClient from '@/components/pages/HomeClient';
import { metaPour, nbMarques, nbMachines } from '@/lib/seo';
import { siteWebJsonLd } from '@/content/seo/site';
import { faqJsonLd } from '@/components/FaqList';
import { accueilFaq } from '@/data/accueil';

export const metadata = metaPour('/');

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteWebJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(accueilFaq(nbMarques))) }} />
      <HomeClient nbMarques={nbMarques} nbMachines={nbMachines} />
    </>
  );
}
