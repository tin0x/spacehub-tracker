import { useGetArticlesByNavigationQuery, useGetLimitedArticlesQuery } from '@entities/news/api/newsApi.ts';
import type { ArticlePreview, ArticlePreviewArgs } from '@entities/news/types';
import { skipToken } from '@reduxjs/toolkit/query';
import { convertPageToOffset } from '@shared/lib/utils/convertPageToOffset.ts';
import type { ArticleListWidgetProps } from '@widgets/article-list-widget/types.ts';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export const useGetListArticles = ({
  pageKey,
  initialData,
  initialArgs,
}: {
  pageKey: ArticleListWidgetProps['pageKey'];
  initialData: { articlesPreviews?: ArticlePreview[] };
  initialArgs?: ArticlePreviewArgs;
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // raw params
  const rawPage = searchParams.get('page');
  const rawOrdering = searchParams.get('ordering');

  // processed params
  const currentPage = Number(rawPage) && Number(rawPage) > 0 ? Number(rawPage) : 1;
  const ordering = rawOrdering !== '-published_at' && rawOrdering !== 'published_at' ? '-published_at' : rawOrdering;
  const search = searchParams.get('search') || '';

  // data processing for the query
  const itemsPerPage = 10;
  const offset = convertPageToOffset(currentPage, itemsPerPage);

  // processing parameters for correct display
  useEffect(() => {
    if (pageKey === 'home') return;

    const PARAM_KEYS = ['ordering', 'page', 'search'];

    const isPageInvalid = !rawPage || isNaN(Number(rawPage)) || Number(rawPage) <= 0;
    const isOrderingInvalid = !rawOrdering || (rawOrdering !== '-published_at' && rawOrdering !== 'published_at');
    const hasTrashKeys = Array.from(searchParams.keys()).some((key) => !PARAM_KEYS.includes(key));

    if (isPageInvalid || isOrderingInvalid || hasTrashKeys) {
      const cleanParams = new URLSearchParams();
      cleanParams.set('ordering', ordering);
      cleanParams.set('page', currentPage.toString());

      if (search) cleanParams.set('search', search);

      router.replace(`${pathname}?${cleanParams.toString()}`);
    }
  }, [currentPage, ordering, rawPage, rawOrdering, searchParams, search, pageKey, router, pathname]);

  const articlesPreviews = initialData?.articlesPreviews;
  const isFetchLimitedArticles = articlesPreviews || pageKey !== 'home' ? skipToken : undefined;
  const limitedArticles = useGetLimitedArticlesQuery(isFetchLimitedArticles);

  const isInitialArgs =
    initialArgs?.limit === itemsPerPage.toString() &&
    initialArgs.offset === offset &&
    initialArgs.ordering === ordering &&
    (initialArgs.search ?? '') === search;

  const articlesByNavigation = useGetArticlesByNavigationQuery(
    isInitialArgs || pageKey !== 'news'
      ? skipToken
      : {
          offset,
          limit: itemsPerPage,
          ordering,
          search,
        },
  );

  const data =
    pageKey === 'news'
      ? isInitialArgs
        ? articlesPreviews
        : articlesByNavigation.data?.results
      : (articlesPreviews ?? limitedArticles.data);

  const length = data?.length;

  const isLoading =
    pageKey === 'news'
      ? !isInitialArgs && (articlesByNavigation.isLoading || articlesByNavigation.isFetching)
      : !articlesPreviews && (limitedArticles.isLoading || limitedArticles.isFetching);

  const isError = pageKey === 'news' ? !isInitialArgs && articlesByNavigation.isError : limitedArticles.isError;

  const handleGoHome = () => router.push('/');

  return {
    data: data ?? [],
    totalCount: articlesByNavigation.data?.count ?? 0,
    isEmpty: length === 0,
    isLoading,
    isError,
    handleGoHome,
  };
};
