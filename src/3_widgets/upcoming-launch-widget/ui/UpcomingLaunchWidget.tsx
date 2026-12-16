'use client';

import { MissionInformationTable } from '@entities/news';
import { LaunchTimer } from '@features/launch-timer';
import Heading from '@shared/ui/heading/Heading.tsx';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder.tsx';
import UpcomingLaunchSkeleton from '@shared/ui/skeletons/upcoming-launch-skeleton/UpcomingLaunchSkeleton.tsx';
import VideoPlayer from '@shared/ui/video-player/VideoPlayer.tsx';
import { useGetInfoUpcomingLaunch } from '@widgets/upcoming-launch-widget/model/useGetInfoUpcomingLaunch.ts';
import type { UpcomingLaunchWidgetProps } from '@widgets/upcoming-launch-widget/types';

const UpcomingLaunchWidget = ({ initialData }: UpcomingLaunchWidgetProps) => {
  const { isEmpty, video, fallback, heading, timer, mission, isLoading, isError, handleGoHome } =
    useGetInfoUpcomingLaunch({ initialData });

  if (isLoading) return <UpcomingLaunchSkeleton />;
  if (isEmpty) return <QueryPlaceholder type="empty" />;
  if (isError) return <QueryPlaceholder type="error" onClick={handleGoHome} />;

  return (
    <section className="flex flex-col gap-8 md:gap-11">
      <Heading className="items-start" title="Upcoming Launch" />
      <VideoPlayer video={video} fallback={fallback} />
      <Heading title={heading?.name} description={heading?.description} />
      <LaunchTimer timer={timer || 0} />
      <MissionInformationTable mission={mission} />
    </section>
  );
};

export default UpcomingLaunchWidget;
