import { useGetAgenciesByNavigationQuery } from '@entities/agency/api/agencyApi.ts';
import type { AgencyPreviewArgs, AgencyPreviews } from '@entities/agency/types';
import { skipToken } from '@reduxjs/toolkit/query';
import { convertPageToOffset } from '@shared/lib/utils/convertPageToOffset.ts';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export const useGetAgencies = ({
  initialArgs,
  initialData,
}: {
  initialArgs: AgencyPreviewArgs;
  initialData: AgencyPreviews;
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // raw params
  const rawOrdering = searchParams.get('ordering');
  const rawTypeId = searchParams.get('type__id');
  const rawPage = searchParams.get('page');

  // processed params
  const ordering =
    rawOrdering !== '-total_launch_count' &&
    rawOrdering !== 'total_launch_count' &&
    rawOrdering !== '-name' &&
    rawOrdering !== 'name'
      ? '-total_launch_count'
      : rawOrdering;
  const typeId = !isNaN(Number(rawTypeId)) && Number(rawTypeId) > 0 && Number(rawTypeId) < 6 ? Number(rawTypeId) : 1;
  const page = !isNaN(Number(rawPage)) && Number(rawPage) > 0 ? Number(rawPage) : 1;
  const search = searchParams.get('search') || '';

  // data processing for correct query
  const itemsPerPage = 10;
  const offset = convertPageToOffset(page, itemsPerPage);

  // data processing for correct URL display
  useEffect(() => {
    const PARAMS_KEYS = ['ordering', 'type__id', 'page', 'search'];

    const isOrderingInvalid =
      !rawOrdering ||
      (rawOrdering !== '-total_launch_count' &&
        rawOrdering !== 'total_launch_count' &&
        rawOrdering !== '-name' &&
        rawOrdering !== 'name');
    const isTypeIdInvalid = !rawTypeId || isNaN(Number(rawTypeId)) || Number(rawTypeId) <= 0 || Number(rawTypeId) > 5;
    const isPageInvalid = !rawPage || isNaN(Number(rawPage)) || Number(rawPage) <= 0;
    const hasTrashKeys = Array.from(searchParams.keys()).some((key) => !PARAMS_KEYS.includes(key));

    if (isOrderingInvalid || isTypeIdInvalid || isPageInvalid || hasTrashKeys) {
      const cleanParams = new URLSearchParams();

      cleanParams.set('ordering', ordering);
      cleanParams.set('type__id', typeId.toString());
      cleanParams.set('page', page.toString());

      if (search) cleanParams.set('search', search);

      router.replace(`${pathname}?${cleanParams.toString()}`);
    }
  }, [ordering, page, pathname, rawOrdering, rawPage, rawTypeId, router, search, searchParams, typeId]);

  const isInitialArgs =
    initialArgs.limit === itemsPerPage &&
    initialArgs.offset === offset &&
    initialArgs.ordering === ordering &&
    initialArgs.typeId === typeId &&
    (initialArgs.search ?? '') === search;

  const { data, isLoading, isFetching, isError, refetch } = useGetAgenciesByNavigationQuery(
    isInitialArgs
      ? skipToken
      : {
          offset,
          limit: itemsPerPage,
          typeId,
          ordering,
          search,
        },
  );

  const agencies = isInitialArgs ? initialData : data;

  return {
    data: agencies?.results ?? [],
    totalCount: agencies?.count ?? 0,
    isEmpty: agencies?.results.length === 0,
    isLoading: isInitialArgs ? false : isLoading || isFetching,
    isError,
    refetch,
  };
};
