'use client';

import { AstronautPreviewList } from '@entities/astronaut';
import type { AstronautPreviewArgs, AstronautPreviews } from '@entities/astronaut/types';
import { ChangePage } from '@features/change-page';
import Heading from '@shared/ui/heading/Heading.tsx';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder.tsx';
import AstronautSkeleton from '@shared/ui/skeletons/astronaut-skeleton/AstronautSkeleton.tsx';
import { useGetAstronauts } from '@widgets/astronaut-list-widget/model/useGetAstronauts.ts';
import { ContentFilterWidget } from '@widgets/content-filter-widget';

const AstronautListWidget = ({
  initialArgs,
  initialData,
}: {
  initialArgs: AstronautPreviewArgs;
  initialData: AstronautPreviews;
}) => {
  const { data, totalCount, isEmpty, isLoading, isError, refetch } = useGetAstronauts({ initialArgs, initialData });

  const renderContent = () => {
    if (isLoading) return <AstronautSkeleton />;
    if (isEmpty) return <QueryPlaceholder type="empty" />;
    if (isError) return <QueryPlaceholder type="error" onClick={refetch} />;

    return <AstronautPreviewList astronauts={data} />;
  };

  return (
    <section className="flex flex-col gap-10">
      <ContentFilterWidget pageKey="astronauts" />
      <Heading className="mb-10 items-start" title="List of Astronauts" />
      {renderContent()}
      <ChangePage totalCount={totalCount} />
    </section>
  );
};

export default AstronautListWidget;
