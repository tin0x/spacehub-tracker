import { baseNewsApi } from '@shared/api/baseNewsApi.ts';

import type {
  ArticleFilteredPreviewArgs,
  ArticlePreview,
  ArticlePreviewArgs,
  ArticlePreviews,
  CurrentArticle,
  CurrentArticleArgs,
} from '@entities/news/types.ts';
import { mapArticlePreview } from '@entities/news/mappers/mapArticlePreview.ts';
import { mapCurrentArticle } from '@entities/news/mappers/mapCurrentArticle.ts';
import { CurrentArticleDTOSchema } from '@entities/news/schemas/CurrentArticleDTOSchema.ts';
import { ArticlePreviewsDTOSchema } from '@entities/news/schemas/ArticlePreviewsDTOSchema.ts';

const newsApi = baseNewsApi.injectEndpoints({
  endpoints: (build) => ({
    getLimitedArticles: build.query<ArticlePreview[], ArticlePreviewArgs>({
      query: ({ limit }) => ({
        url: '/articles',
        params: {
          limit,
          ordering: '-published_at',
        },
      }),
      transformResponse: (response: unknown): ArticlePreview[] => {
        const dto = ArticlePreviewsDTOSchema.parse(response);
        return dto.results.map(mapArticlePreview);
      },
    }),
    getArticlesByNavigation: build.query<ArticlePreviews, ArticleFilteredPreviewArgs>({
      query: ({ limit, offset, ordering, search }) => ({
        url: '/articles',
        params: {
          limit,
          offset,
          ordering,
          search,
        },
      }),
      transformResponse: (response: unknown): ArticlePreviews => {
        const dto = ArticlePreviewsDTOSchema.parse(response);
        const articles = dto.results.map(mapArticlePreview);
        return { count: dto.count, results: articles };
      },
    }),
    getArticleById: build.query<CurrentArticle, CurrentArticleArgs>({
      query: ({ articleId }) => ({
        url: `/articles/${articleId}`,
      }),
      transformResponse: (response: unknown): CurrentArticle => {
        const dto = CurrentArticleDTOSchema.parse(response);
        return mapCurrentArticle(dto);
      },
    }),
  }),
});

export const { useGetLimitedArticlesQuery, useGetArticlesByNavigationQuery, useGetArticleByIdQuery } = newsApi;
