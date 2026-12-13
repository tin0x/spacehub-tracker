import { useGetUpcomingLaunchQuery } from '@entities/launch/api/launchApi.ts';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export const useGetInfoUpcomingLaunch = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const { futureLaunch, isLoading, isFetching, isError } = useGetUpcomingLaunchQuery(undefined, {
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
  });

  useEffect(() => {
    const hasTrashKeys = Array.from(searchParams.keys()).length > 0;

    if (hasTrashKeys) {
      router.replace(pathname);
    }
  }, [searchParams]);

  const handleGoHome = () => router.push('/');

  return {
    isEmpty: !futureLaunch && !isLoading && !isFetching,
    video: futureLaunch?.video,
    fallback: futureLaunch?.fallback,
    heading: futureLaunch?.heading,
    timer: futureLaunch?.timer,
    mission: futureLaunch?.mission,
    isLoading: isLoading || isFetching,
    isError,
    handleGoHome,
  };
};
