'use client';

import { LaunchPreviewList } from '@entities/launch';
import { ChangePage } from '@features/change-page';
import Heading from '@shared/ui/heading/Heading.tsx';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder.tsx';
import LaunchSkeleton from '@shared/ui/skeletons/launch-skeleton/LaunchSkeleton.tsx';
import { useGetLaunches } from '@widgets/launch-list-widget/model/useGetLaunches.ts';
import type { LaunchListWidgetProps } from '@widgets/launch-list-widget/types';

const LaunchListWidget = ({ initialData, initialArgs }: LaunchListWidgetProps) => {
  const { launches, totalCount, isLoading, isEmpty, isError, refetch } = useGetLaunches({ initialArgs, initialData });

  const renderContent = () => {
    if (isLoading) return <LaunchSkeleton count={9} />;
    if (isEmpty) return <QueryPlaceholder type="empty" />;
    if (isError) return <QueryPlaceholder type="error" onClick={refetch} />;

    return <LaunchPreviewList launches={launches} />;
  };

  return (
    <section>
      <Heading className="mb-10 items-start" title="List of Launches" />
      {renderContent()}
      <ChangePage totalCount={totalCount} />
    </section>
  );
};

export default LaunchListWidget;
