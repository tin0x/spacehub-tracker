import { useParams } from 'react-router-dom';
import { skipToken } from '@reduxjs/toolkit/query';
import { useGetLaunchByIdQuery } from '@entities/launch/api/launchApi.ts';
import { useToggleTitle } from '@shared/hooks/router/useToggleTitle.ts';

export const useGetDetailsLaunch = () => {
  const { id } = useParams();

  const { data, isLoading, isFetching, isError, refetch } = useGetLaunchByIdQuery(id ? { launchId: id } : skipToken);

  useToggleTitle(data?.video?.title || data?.launchInfo?.name || 'Launch');

  return {
    data: data,
    isLoading: isLoading || isFetching,
    isError,
    refetch,
  };
};
