import { convertTime } from '@shared/lib/utils/convertTime.ts';
import { mapVideo } from '@entities/launch/mappers/mapVideo.ts';
import type { UpcomingLaunch, UpcomingLaunchDTO } from '@entities/launch/types.ts';

export const mapUpcomingLaunch = (dto: UpcomingLaunchDTO): UpcomingLaunch => {
  const start = dto.window_start ? new Date(dto.window_start).getTime() : 0;
  const end = dto.window_end ? new Date(dto.window_end).getTime() : 0;
  const windowDiffLaunch = end - start;

  return {
    video: mapVideo(dto),
    fallback: {
      name: dto.image?.name ?? 'unknown',
      url: dto.image?.image_url,
    },
    heading: {
      name: dto.name,
      description: `Launch Date: ${new Date(dto.window_start).toISOString().replace('T', ' ').slice(0, 19)} UTC`,
    },
    timer: start,
    mission: {
      description: dto.mission?.description ?? 'unknown',
      type: dto.mission?.type ?? 'unknown',
      rocket: dto.rocket?.configuration.name ?? 'unknown',
      launchWindow: `${convertTime(windowDiffLaunch).hours.toString()} hours`,
    },
  };
};
