'use client';

import { AgencyPreviewList } from '@entities/agency';
import type { AgencyPreviewArgs, AgencyPreviews } from '@entities/agency/types';
import { ChangePage } from '@features/change-page';
import Heading from '@shared/ui/heading/Heading.tsx';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder.tsx';
import AgencySkeleton from '@shared/ui/skeletons/agency-skeleton/AgencySkeleton.tsx';
import { useGetAgencies } from '@widgets/agency-list-widget/model/useGetAgencies.ts';

const AgencyListWidget = ({
  initialArgs,
  initialData,
}: {
  initialArgs: AgencyPreviewArgs;
  initialData: AgencyPreviews;
}) => {
  const { data, totalCount, isEmpty, isLoading, isError, refetch } = useGetAgencies({ initialArgs, initialData });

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
