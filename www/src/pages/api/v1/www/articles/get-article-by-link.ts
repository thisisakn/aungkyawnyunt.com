import type { NextApiRequest, NextApiResponse } from 'next';
import { mockArticles } from 'app/mocks/article.mocks';
import { mockArticleDetails } from 'app/mocks/articleDetail.mocks';
import {
  getMockArticleCategories,
  getMockArticleId,
  isPublishedMockArticle,
  mapMockArticleSummary,
  normalizeMockDate,
  type MockArticleSummary,
} from 'app/mocks/mockArticleData';
import { normalizeMockId } from 'app/mocks/mockId';

type ArticleDetail = {
  _id: string;
  article_id: string;
  type: string;
  asc_index: number;
  title: string;
  value: string;
  before_description: string;
  after_description: string;
  created_at: string;
  updated_at: string;
};

type ArticleResponse = MockArticleSummary & {
  status: number;
  metaTag: string;
  description: string;
  intro: string;
  articleDetails: ArticleDetail[];
  hitCount: number;
  updated_at: string;
  relatedItems: MockArticleSummary[];
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ArticleResponse | { message: string }>,
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ message: 'Method not allowed' });
    return;
  }

  const link =
    typeof req.body?.link === 'string' ? req.body.link.trim() : '';
  if (!link) {
    res.status(400).json({ message: 'Article link is required' });
    return;
  }

  const article = mockArticles.find(
    (item) => item.link === link && isPublishedMockArticle(item),
  );
  if (!article) {
    res.status(404).json({ message: 'Article not found' });
    return;
  }

  const articleDetailIds = new Set(
    article.articleDetails.map(({ articleDetailId }) =>
      normalizeMockId(articleDetailId),
    ),
  );
  const articleDetails = mockArticleDetails
    .filter((detail) => {
      const detailId = normalizeMockId(detail._id);
      const isReferenced = articleDetailIds.has(detailId);
      const detailArticleId =
        'article_id' in detail ? detail.article_id : undefined;
      const belongsToArticle =
        detailArticleId !== undefined &&
        normalizeMockId(detailArticleId) === getMockArticleId(article);
      const deletedAt =
        'deletedAt' in detail
          ? detail.deletedAt
          : 'deleted_at' in detail
            ? detail.deleted_at
            : undefined;

      return (
        (isReferenced || belongsToArticle) &&
        (deletedAt === undefined || deletedAt === null || deletedAt === '')
      );
    })
    .sort(
      (left, right) =>
        (typeof left.asc_index === 'number' ? left.asc_index : 0) -
        (typeof right.asc_index === 'number' ? right.asc_index : 0),
    )
    .map((detail) => {
      const type =
        typeof detail.type === 'number'
          ? detail.type === 1
            ? 'image'
            : detail.type === 2
              ? 'code'
              : detail.type === 3
                ? 'command'
                : 'text'
          : detail.type;
      const value = typeof detail.value === 'string' ? detail.value : '';
      const redactCommand = false;
        // article.link === 'reverse-shell-access-and-how-to-prevent-it' &&
        // (detail.type === 3 || detail.type === 'command');
      const createdAt =
        'createdAt' in detail
          ? detail.createdAt
          : 'created_at' in detail
            ? detail.created_at
            : undefined;
      const updatedAt =
        'updatedAt' in detail
          ? detail.updatedAt
          : 'updated_at' in detail
            ? detail.updated_at
            : undefined;

      return {
        _id: normalizeMockId(detail._id),
        article_id: getMockArticleId(article),
        type,
        asc_index:
          typeof detail.asc_index === 'number' ? detail.asc_index : 0,
        title: redactCommand
          ? 'Command example omitted'
          : typeof detail.title === 'string'
            ? detail.title
            : '',
        value: redactCommand
          ? 'Command details are omitted. See the prevention guidance above.'
          : type === 'image'
            ? value.replace(/^media\/articles\//, '')
            : value,
        before_description: redactCommand
          ? ''
          : typeof detail.before_description === 'string'
            ? detail.before_description
            : '',
        after_description: redactCommand
          ? ''
          : typeof detail.after_description === 'string'
            ? detail.after_description
            : '',
        created_at: normalizeMockDate(createdAt),
        updated_at: normalizeMockDate(updatedAt),
      };
    });

  const categoryIds = new Set(
    getMockArticleCategories(article).map((category) => category._id),
  );
  const relatedItems = mockArticles
    .filter(
      (item) =>
        getMockArticleId(item) !== getMockArticleId(article) &&
        isPublishedMockArticle(item) &&
        getMockArticleCategories(item).some((category) =>
          categoryIds.has(category._id),
        ),
    )
    .sort(
      (left, right) =>
        new Date(mapMockArticleSummary(right).createdAt).getTime() -
        new Date(mapMockArticleSummary(left).createdAt).getTime(),
    )
    .slice(0, 6)
    .map(mapMockArticleSummary);

  res.status(200).json({
    ...mapMockArticleSummary(article),
    status: article.status,
    description: article.description,
    intro: article.intro,
    articleDetails,
    hitCount:
      'hitCount' in article && typeof article.hitCount === 'number'
        ? article.hitCount
        : 0,
    updated_at: normalizeMockDate(
      'updated_at' in article ? article.updated_at : undefined,
    ),
    relatedItems,
  });
}
