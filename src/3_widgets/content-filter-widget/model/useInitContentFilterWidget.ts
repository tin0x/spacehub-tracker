import { dataToFilter } from '@widgets/content-filter-widget/model/constants.ts';
import type { PagesKeys } from '@widgets/content-filter-widget/types.ts';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react';

export const useInitContentFilterWidget = (pageKey: PagesKeys) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const selectOptions = dataToFilter[pageKey].selectors;
  const radioOptions = dataToFilter[pageKey]?.radios?.options;

  const searchSelectValue = searchParams.get(dataToFilter[pageKey].sortParam);
  const searchRadioValue = searchParams.get(dataToFilter[pageKey]?.radios?.radioParam || '') ?? undefined;

  const selectParam = dataToFilter[pageKey].sortParam;
  const radioParam = dataToFilter[pageKey]?.radios?.radioParam;

  const currentSelectLabel = dataToFilter[pageKey].selectors.find((el) => el.value === searchSelectValue)?.label;

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const handleChangeValue = (paramName: string, value: string) => {
    const params = new URLSearchParams(searchParams);

    if (paramName !== 'ordering') {
      params.set('page', '1');
    }

    params.set(paramName, value);
    router.push(`${pathname}?${params.toString()}`);
  };

  return {
    selectOptions,
    radioOptions,
    searchRadioValue,
    selectParam,
    radioParam,
    currentSelectLabel,
    handleSubmit,
    handleChangeValue,
  };
};
