// Lecture côté serveur des articles du blog (public/blogData.json + public/blogContent.json).
// Les pages du blog reçoivent les données en props : le HTML est complet sans JavaScript.
import fs from 'fs';
import path from 'path';

const readJson = (file) =>
  JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', file), 'utf8'));

export const getBlogData = () => readJson('blogData.json');

export const getArticles = () => getBlogData().articles || [];

export const getArticle = (slug) => getArticles().find((a) => a.slug === slug) || null;

export const getArticleContent = (slug) => readJson('blogContent.json')[slug]?.content || '';

// Date de dernière modification : champ updatedAt s'il existe, sinon date de publication.
export const articleModifiedAt = (article) => article.updatedAt || article.publishedAt || null;

// Articles liés : même catégorie d'abord, puis les autres, 3 au maximum.
export const getRelatedArticles = (article, all = getArticles()) => {
  const others = all.filter((a) => a.id !== article.id);
  const same = others.filter((a) => a.category === article.category);
  const rest = others.filter((a) => a.category !== article.category);
  return [...same, ...rest].slice(0, 3);
};
