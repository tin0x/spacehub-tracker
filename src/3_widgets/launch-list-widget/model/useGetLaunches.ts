import { useGetLaunchesByNavigationQuery } from '@entities/launch/api/launchApi.ts';
import type { LaunchesPreview, LaunchPreviewArgs } from '@entities/launch/types';
import { skipToken } from '@reduxjs/toolkit/query';
import { convertPageToOffset } from '@shared/lib/utils/convertPageToOffset.ts';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export const useGetLaunches = ({
  initialArgs,
  initialData,
}: {
  initialArgs: LaunchPreviewArgs;
  initialData: LaunchesPreview;
}) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // raw params
  const rawOrdering = searchParams.get('ordering');
  const rawStatus = searchParams.get('status');
  const rawPage = searchParams.get('page');

  // processed params
  const ordering =
    rawOrdering !== '-last_updated' &&
    rawOrdering !== 'last_updated' &&
    rawOrdering !== '-name' &&
    rawOrdering !== 'name'
      ? '-last_updated'
      : rawOrdering;
  const status = !isNaN(Number(rawStatus)) && Number(rawStatus) > 0 ? Number(rawStatus) : 1;
  const page = !isNaN(Number(rawPage)) && Number(rawPage) > 0 ? Number(rawPage) : 1;
  const search = searchParams.get('search') || '';

  // data processing for the query
  const itemsPerPage = 10;
  const currentPage = convertPageToOffset(page, itemsPerPage);

  const isInitialQuery =
    ordering === initialArgs.ordering &&
    status === initialArgs.status &&
    search === initialArgs.search &&
    currentPage === initialArgs.offset;

  // params processing for correct display
  useEffect(() => {
    const PARAMS_KEYS = ['ordering', 'status', 'page', 'search'];

    const isOrderingInvalid =
      !rawOrdering ||
      (rawOrdering !== '-last_updated' &&
        rawOrdering !== 'last_updated' &&
        rawOrdering !== '-name' &&
        rawOrdering !== 'name');
    const isStatusInvalid = !rawStatus || isNaN(Number(rawStatus)) || Number(rawStatus) <= 0;
    const isPageInvalid = !rawPage || isNaN(Number(rawPage)) || Number(rawPage) <= 0;
    const hasTrashKeys = Array.from(searchParams.keys()).some((key) => !PARAMS_KEYS.includes(key));

    if (isOrderingInvalid || isStatusInvalid || isPageInvalid || hasTrashKeys) {
      const cleanParams = new URLSearchParams();
      cleanParams.set('ordering', ordering);
      cleanParams.set('status', status.toString());
      cleanParams.set('page', page.toString());

      if (search) cleanParams.set('search', search);
      router.replace(`${pathname}?${cleanParams.toString()}`);
    }
  }, [ordering, page, pathname, rawOrdering, rawPage, rawStatus, router, search, searchParams, status]);

  const { data, isLoading, isFetching, isError, refetch } = useGetLaunchesByNavigationQuery(
    isInitialQuery
      ? skipToken
      : {
          ordering,
          status,
          search,
          offset: currentPage,
        },
  );

  const launchesData = isInitialQuery ? initialData : data;

  return {
    launches: launchesData?.launches ?? [],
    totalCount: launchesData?.count ?? 0,
    isLoading: isInitialQuery ? false : isLoading || isFetching,
    isEmpty: !launchesData || launchesData.launches.length === 0,
    isError,
    refetch,
  };
};
