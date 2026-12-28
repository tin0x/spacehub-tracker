import type { UpcomingLaunch } from '@entities/launch';
import { useGetUpcomingLaunchQuery } from '@entities/launch/api/launchApi.ts';
import { skipToken } from '@reduxjs/toolkit/query';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export const useGetInfoUpcomingLaunch = ({ initialData }: { initialData?: UpcomingLaunch }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const { futureLaunch, isLoading, isFetching, isError } = useGetUpcomingLaunchQuery(
    initialData ? skipToken : undefined,
    {
      selectFromResult: ({ data, isLoading, isFetching, isError }) => {
        const now = Date.now();
        const found = data?.find((l) => now < l.timer);

        return {
          futureLaunch: found,
          isLoading,
          isFetching,
          isError,
        };
      },
    },
  );

  useEffect(() => {
    const hasTrashKeys = Array.from(searchParams.keys()).length > 0;

    if (hasTrashKeys) {
      router.replace(pathname);
    }
  }, [pathname, router, searchParams]);

  const handleGoHome = () => router.push('/');

  const upcomingLaunch = initialData ?? futureLaunch;

  return {
    isEmpty: !upcomingLaunch && !isLoading && !isFetching,
    video: upcomingLaunch?.video,
    fallback: upcomingLaunch?.fallback,
    heading: upcomingLaunch?.heading,
    timer: upcomingLaunch?.timer,
    mission: upcomingLaunch?.mission,
    isLoading: initialData ? false : isLoading || isFetching,
    isError,
    handleGoHome,
  };
};
