'use client';

import { SpacecraftPreviewList } from '@entities/spacecraft';
import type { SpacecraftPreviewArgs, SpacecraftPreviews } from '@entities/spacecraft/types';
import { ChangePage } from '@features/change-page';
import Heading from '@shared/ui/heading/Heading.tsx';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder.tsx';
import SpacecraftsSkeleton from '@shared/ui/skeletons/spacecraft-skeleton/SpacecraftsSkeleton.tsx';
import { useGetSpacecraftsPreview } from '@widgets/spacecraft-list-widget/model/useGetSpacecraftsPreview.ts';

const SpacecraftListWidget = ({
  initialArgs,
  initialData,
}: {
  initialArgs: SpacecraftPreviewArgs;
  initialData: SpacecraftPreviews;
}) => {
  const { data, totalCount, isLoading, isEmpty, isError, refetch } = useGetSpacecraftsPreview({
    initialArgs,
    initialData,
  });

  const renderContent = () => {
    if (isLoading) return <SpacecraftsSkeleton />;
    if (isEmpty) return <QueryPlaceholder type="empty" />;
    if (isError) return <QueryPlaceholder type="error" onClick={refetch} />;

    return <SpacecraftPreviewList spacecrafts={data} />;
  };

  return (
    <section>
      <Heading className="mb-10 items-start" title="List of Spacecrafts" />
      {renderContent()}
      <ChangePage totalCount={totalCount} />
    </section>
  );
};

export default SpacecraftListWidget;
