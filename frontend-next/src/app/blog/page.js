export const dynamic = "force-dynamic";
import BlogPageClient from '@/components/pages/BlogPageClient';
import FilAriane from '@/components/FilAriane';
import { getBlogData } from '@/lib/blog';
import { metaPour } from '@/lib/seo';

export const metadata = metaPour('/blog');

export default function BlogPage() {
  const { articles = [], categories = [] } = getBlogData();
  return (
    <>
      <FilAriane items={[{ nom: 'Blog', href: '/blog' }]} />
      <BlogPageClient articles={articles} categories={categories} />
    </>
  );
}
