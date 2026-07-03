import React from 'react';
import Heading from '@shared/ui/heading/Heading.tsx';
import { useGetAgencies } from '@widgets/agency-list-widget/model/useGetAgencies.ts';
import ChangePage from '@features/change-page/ui/ChangePage.tsx';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder.tsx';
import AgencyPreviewList from '@entities/agency/ui/agency-preview-list/AgencyPreviewList.tsx';
import AgencySkeleton from '@shared/ui/skeletons/agency-skeleton/AgencySkeleton.tsx';

const AgencyListWidget: React.FC = () => {
  const { data, totalCount, isEmpty, isLoading, isError, refetch } = useGetAgencies();

  const renderContent = () => {
    if (isLoading) return <AgencySkeleton />;
    if (isEmpty) return <QueryPlaceholder type="empty" />;
    if (isError) return <QueryPlaceholder type="error" onClick={refetch} />;

    return <AgencyPreviewList agencies={data} />;
  };

  return (
    <section>
      <Heading className="mb-10 items-start" title="List of Agencies" />
      {renderContent()}
      <ChangePage totalCount={totalCount} />
    </section>
  );
};

export default AgencyListWidget;
