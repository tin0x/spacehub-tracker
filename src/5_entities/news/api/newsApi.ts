import { baseNewsApi } from '@shared/api/baseNewsApi.ts';

import type {
  ArticleFilteredPreviewArgs,
  ArticlePreview,
  ArticlePreviewArgs,
  ArticlePreviewDTO,
  ArticlePreviews,
  ArticlePreviewsDTO,
  CurrentArticle,
  CurrentArticleArgs,
  CurrentArticleDTO,
} from '@entities/news/types.ts';
import { mapArticlePreview } from '@entities/news/mappers/mapArticlePreview.ts';
import { mapCurrentArticle } from '@entities/news/mappers/mapCurrentArticle.ts';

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
      transformResponse: (response: { results: ArticlePreviewDTO[] }): ArticlePreview[] => {
        return response.results.map(mapArticlePreview);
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
      transformResponse: (response: ArticlePreviewsDTO): ArticlePreviews => {
        const articles = response.results.map(mapArticlePreview);
        return { count: response.count, results: articles };
      },
    }),
    getArticleById: build.query<CurrentArticle, CurrentArticleArgs>({
      query: ({ articleId }) => ({
        url: `/articles/${articleId}`,
      }),
      transformResponse: (response: CurrentArticleDTO): CurrentArticle => {
        return mapCurrentArticle(response);
      },
    }),
  }),
});

export const { useGetLimitedArticlesQuery, useGetArticlesByNavigationQuery, useGetArticleByIdQuery } = newsApi;
