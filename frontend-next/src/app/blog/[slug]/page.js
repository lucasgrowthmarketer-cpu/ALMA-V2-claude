export const dynamic = "force-dynamic";
import { notFound } from 'next/navigation';
import BlogArticlePageClient from '@/components/pages/BlogArticlePageClient';
import FilAriane from '@/components/FilAriane';
import { getArticle, getArticleContent, getRelatedArticles, articleModifiedAt } from '@/lib/blog';
import { metaPour, pageDuRegistre } from '@/lib/seo';
import { BASE_URL, ORG_REF } from '@/content/seo/site';

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const article = getArticle(params.slug);
  if (!article) return {};
  return metaPour(`/blog/${params.slug}`, { image: article.heroImage, type: 'article' });
}

export default async function BlogArticlePage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const article = getArticle(params.slug);
  if (!article) notFound();
  const url = `${BASE_URL}/blog/${article.slug}`;
  const modifiedAt = articleModifiedAt(article);
  const image = article.heroImage?.startsWith('http') ? article.heroImage : `${BASE_URL}${article.heroImage}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: pageDuRegistre(`/blog/${article.slug}`)?.description || article.excerpt,
    ...(article.heroImage ? { image } : {}),
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(modifiedAt ? { dateModified: modifiedAt } : {}),
    author: { '@type': 'Person', name: 'Jean-Baptiste Borron' },
    publisher: ORG_REF,
    mainEntityOfPage: url,
    inLanguage: 'fr-FR',
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FilAriane visible={false} items={[{ nom: 'Blog', href: '/blog' }, { nom: article.title, href: `/blog/${article.slug}` }]} />
      <BlogArticlePageClient
        article={article}
        content={getArticleContent(article.slug)}
        relatedArticles={getRelatedArticles(article)}
        modifiedAt={modifiedAt}
      />
    </>
  );
}
