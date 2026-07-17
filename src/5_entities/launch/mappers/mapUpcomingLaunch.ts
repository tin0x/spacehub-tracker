import { convertTime } from '@shared/lib/utils/convertTime.ts';
import { mapVideo } from '@entities/launch/mappers/mapVideo.ts';
import type { UpcomingLaunch } from '@entities/launch/types.ts';
import type { UpcomingLaunchDTO } from '@entities/launch/schemas/UpcomingLaunchesDTOSchema.ts';

export const mapUpcomingLaunch = (dto: UpcomingLaunchDTO): UpcomingLaunch => {
  const startDate = dto.window_start ? new Date(dto.window_start) : undefined;
  const start = startDate?.getTime() ?? 0;
  const endDate = dto.window_end ? new Date(dto.window_end) : undefined;
  const end = endDate?.getTime() ?? 0;
  const windowDiffLaunch = end - start;

  return {
    video: mapVideo(dto),
    fallback: {
      name: dto.image?.name ?? 'unknown',
      url: dto.image?.image_url ?? '',
    },
    heading: {
      name: dto.name,
      description: startDate
        ? `Launch Date: ${startDate.toISOString().replace('T', ' ').slice(0, 19)} UTC`
        : 'Launch Date: unknown',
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
