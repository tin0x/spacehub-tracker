import type { CurrentLaunch } from '@entities/launch/types.ts';
import { mapVideo } from '@entities/launch/mappers/mapVideo.ts';
import type { CurrentLaunchDTO } from '@entities/launch/schemas/CurrentLaunchDTOSchema.ts';

export const mapCurrentLaunch = (dto: CurrentLaunchDTO): CurrentLaunch => ({
  launchInfo: {
    name: dto.name,
    image: dto.image?.image_url ?? '',
    rocket: dto.rocket?.configuration.name ?? 'unknown',
    pad: dto.pad?.name ?? 'unknown',
    status: {
      name: dto.status?.abbrev ?? 'unknown',
      description: dto.status?.description ?? 'unknown',
    },
  },
  provider: {
    id: dto.launch_service_provider.id,
    name: dto.launch_service_provider?.name ?? 'unknown',
    type: dto.launch_service_provider.type?.name ?? 'unknown',
    country: dto.launch_service_provider?.country?.[0]?.name ?? 'unknown',
    admin: dto.launch_service_provider.administrator ?? 'unknown',
    logo: dto.launch_service_provider?.logo?.thumbnail_url ?? '',
  },
  video: mapVideo(dto),
});
