import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';

export const useChangePage = (totalCount: number, itemsPerPage: number) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWindowWidth(window.innerWidth);
  }, []);

  const currentPage = searchParams.get('page') ? Number(searchParams.get('page')) : 1;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const maxCount = Math.min(totalCount, 1000);
  const totalPages = Math.ceil(maxCount / itemsPerPage);

  const siblingCount = windowWidth < 460 ? 1 : 2;
  const startPage = Math.max(1, currentPage - siblingCount);
  const lastPage = Math.min(totalPages, currentPage + siblingCount);

  const slicedPages = [];

  for (let i = startPage; i <= lastPage; i++) {
    slicedPages.push(i);
  }

  const isLastPage = currentPage >= totalPages;
  const isFirstPage = currentPage === 1;

  const onTargetPage = (e: React.MouseEvent<HTMLButtonElement>) => {
    const targetPage = e.currentTarget.value.toString();

    const params = new URLSearchParams(searchParams);
    params.set('page', targetPage);
    router.push(`${pathname}?${params}`);
  };

  const onNextPage = () => {
    if (isLastPage) return;

    const params = new URLSearchParams(searchParams);
    params.set('page', (currentPage + 1).toString());
    router.push(`${pathname}?${params}`);
  };

  const onPreviousPage = () => {
    if (isFirstPage) return;

    const params = new URLSearchParams(searchParams);
    params.set('page', (currentPage - 1).toString());
    router.push(`${pathname}?${params}`);
  };

  return { slicedPages, currentPage, isLastPage, isFirstPage, totalPages, onNextPage, onPreviousPage, onTargetPage };
};
