import { mockArticles } from './article.mocks';
import { mockCategories } from './category.mocks';
import { normalizeMockId } from './mockId';

export type MockArticle = (typeof mockArticles)[number];

export type MockArticleCategory = {
  _id: string;
  name: string;
  image: string;
  description: string;
  meta: string;
  parent_id: number | string;
  deleted_at: string;
};

export type MockArticleSummary = {
  _id: string;
  title: string;
  link: string;
  metaTag: string;
  description: string;
  image: string;
  intro: string;
  createdAt: string;
  updatedAt: string;
  categories: MockArticleCategory[];
};

export const normalizeMockDate = (value: unknown): string => {
  if (typeof value === 'string') {
    return value;
  }

  if (
    typeof value === 'object' &&
    value !== null &&
    '$date' in value &&
    typeof value.$date === 'string'
  ) {
    return value.$date;
  }

  return '';
};

export const getMockArticleId = (article: MockArticle): string =>
  normalizeMockId(article._id);

export const isPublishedMockArticle = (article: MockArticle): boolean => {
  const deletedAt =
    'deletedAt' in article
      ? article.deletedAt
      : 'deleted_at' in article
        ? article.deleted_at
        : undefined;

  return (
    article.status === 1 &&
    (deletedAt === undefined || deletedAt === null || deletedAt === '')
  );
};

export const getMockArticleCategories = (
  article: MockArticle,
): MockArticleCategory[] => {
  const categoryIds = article.categories.map(({ categoryId }) =>
    normalizeMockId(categoryId),
  );

  return mockCategories
    .filter((category) => categoryIds.includes(normalizeMockId(category._id)))
    .map((category) => ({
      _id: normalizeMockId(category._id),
      name: category.name,
      image: '',
      description: category.description,
      meta: category.meta,
      parent_id: category.parent_id,
      deleted_at: '',
    }));
};

export const mapMockArticleSummary = (
  article: MockArticle,
): MockArticleSummary => ({
  _id: getMockArticleId(article),
  title: article.title,
  link: article.link,
  metaTag:
    ('metaTag' in article
      ? article.metaTag
      : 'meta_tag' in article
        ? article.meta_tag
        : '') ?? '',
  description: article.description,
  image: article.image.replace(/^media\/articles\//, ''),
  intro: article.intro,
  createdAt: normalizeMockDate(
    'createdAt' in article
      ? article.createdAt
      : 'created_at' in article
        ? article.created_at
        : undefined,
  ),
  updatedAt: normalizeMockDate(
    'updatedAt' in article
      ? article.updatedAt
      : 'updated_at' in article
        ? article.updated_at
        : undefined,
  ),
  categories: getMockArticleCategories(article),
});
