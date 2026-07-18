import type { CurrentLaunchDTO } from '@entities/launch/schemas/CurrentLaunchDTOSchema.ts';
import type { UpcomingLaunchDTO } from '@entities/launch/schemas/UpcomingLaunchesDTOSchema.ts';

export const mapVideo = (dto: CurrentLaunchDTO | UpcomingLaunchDTO) => {
  const video =
    dto?.vid_urls?.find((v) => v.source === 'youtube.com' && v.type.name === 'Official Webcast') ??
    dto?.vid_urls?.find((v) => v.source === 'youtube.com') ??
    dto?.vid_urls?.find((v) => v.url);

  if (!video) return null;

  return {
    title: video.title,
    domain: video.source,
    image: video.feature_image,
    url: video.url,
    videoId: new URL(video.url).searchParams.get('v') ?? null,
    type: video.type.name,
  };
};
