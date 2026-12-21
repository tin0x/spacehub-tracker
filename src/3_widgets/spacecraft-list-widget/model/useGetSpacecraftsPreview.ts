import { useGetSpacecraftByNavigationQuery } from '@entities/spacecraft/api/spacecraftApi.ts';
import type { SpacecraftPreviewArgs, SpacecraftPreviews } from '@entities/spacecraft/types';
import { skipToken } from '@reduxjs/toolkit/query';
import { convertPageToOffset } from '@shared/lib/utils/convertPageToOffset.ts';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export const useGetSpacecraftsPreview = ({
  initialArgs,
  initialData,
}: {
  initialArgs: SpacecraftPreviewArgs;
  initialData: SpacecraftPreviews;
}) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  // raw params
  const rawPage = searchParams.get('page');
  const rawStatus = searchParams.get('status');
  const rawOrdering = searchParams.get('ordering');

  // processed params
  const currentPage = Number(rawPage) && Number(rawPage) > 0 ? Number(rawPage) : 1;
  const status = Number(rawStatus) && Number(rawStatus) > 0 ? Number(rawStatus) : 1;
  const ordering = rawOrdering !== '-flights_count' && rawOrdering !== 'flights_count' ? '-flights_count' : rawOrdering;
  const search = searchParams.get('search') || '';

  // data processing for the request
  const itemsPerPage = 10;
  const offset = convertPageToOffset(currentPage, itemsPerPage);

  // processing parameters for correct display
  useEffect(() => {
    const PARAM_KEYS = ['ordering', 'status', 'page', 'search'];

    const isPageInvalid = !rawPage || isNaN(Number(rawPage)) || Number(rawPage) <= 0;
    const isStatusInvalid = !rawStatus || isNaN(Number(rawStatus)) || Number(rawStatus) <= 0;
    const isOrderingInvalid = !rawOrdering || (rawOrdering !== '-flights_count' && rawOrdering !== 'flights_count');
    const hasTrashKeys = Array.from(searchParams.keys()).some((key) => !PARAM_KEYS.includes(key));

    if (isPageInvalid || isStatusInvalid || isOrderingInvalid || hasTrashKeys) {
      const cleanParams = new URLSearchParams(searchParams);

      cleanParams.set('ordering', ordering);
      cleanParams.set('status', status.toString());
      cleanParams.set('page', currentPage.toString());

      router.replace(`${pathname}?${cleanParams}`);
    }
  }, [rawPage, rawStatus, currentPage, status, ordering, rawOrdering, searchParams, search, router, pathname]);

  const isInitialArgs =
    initialArgs.status === status &&
    initialArgs.limit === itemsPerPage &&
    initialArgs.ordering === ordering &&
    initialArgs.offset === offset &&
    (initialArgs.search ?? '') === search;

  const { data, isLoading, isFetching, isError, refetch } = useGetSpacecraftByNavigationQuery(
    isInitialArgs
      ? skipToken
      : {
          limit: itemsPerPage,
          offset,
          status,
          ordering,
          search,
        },
  );

  const spacecrafts = isInitialArgs ? initialData : data;

  return {
    data: spacecrafts?.results ?? [],
    totalCount: spacecrafts?.count ?? 0,
    isEmpty: spacecrafts?.results?.length === 0,
    isLoading: isInitialArgs ? false : isLoading || isFetching,
    isError,
    refetch,
  };
};
