import { useDebounce } from '@shared/hooks/api/useDebounce.ts';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';

export const useSearchDataByValue = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const initialSearch = searchParams.get('search') || '';
  const [value, setValue] = useState(initialSearch);

  const debouncedValue = useDebounce(value, 700);

  const handleChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
      .trimStart()
      .replace(/[^a-z0-9\s]/gi, '')
      .replace(/\s+/g, ' ');

    setValue(value);
  };

  useEffect(() => {
    const normalizedSearch = debouncedValue.trim();
    const currentSearchInUrl = searchParams.get('search') || '';

    const params = new URLSearchParams(searchParams);
    params.set('search', currentSearchInUrl);

    if (debouncedValue === currentSearchInUrl) return;

    if (!normalizedSearch) {
      params.delete('search');
    } else {
      params.set('search', debouncedValue);
    }

    if (params.has('page') && params.get('page') !== '1') {
      params.set('page', '1');
    }

    router.push(`${pathname}?${params.toString()}`);
  }, [debouncedValue, pathname, router, searchParams]);

  return { value, handleChangeValue };
};
