export const dynamic = "force-dynamic";
import { notFound } from 'next/navigation';
import categoriesData from '@/data/categories.json';
import CategoryPageClient from '@/components/pages/CategoryPageClient';
import FilAriane from '@/components/FilAriane';
import { gammes } from '@/content/seo/pages';
import { metaPour } from '@/lib/seo';
export function generateStaticParams() {
  return Object.keys(categoriesData).map((cat) => ({ category: cat }));
}
export async function generateMetadata({ params: p }) {
  const params = await p;
  if (!categoriesData[params.category]) return {};
  return metaPour(`/gamme/${params.category}`);
}
export default async function GammePage({ params: p }) {
  const params = await p;
  if (!categoriesData[params.category]) notFound();
  const nom = gammes[params.category]?.nom || categoriesData[params.category].nom;
  return (
    <>
      <FilAriane items={[{ nom: `Gamme ${nom.toLowerCase()}`, href: `/gamme/${params.category}` }]} />
      <CategoryPageClient category={params.category} />
    </>
  );
}
