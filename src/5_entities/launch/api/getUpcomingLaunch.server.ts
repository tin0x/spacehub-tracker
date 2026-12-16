import '@entities/launch/api/launchApi.ts';
import { mapUpcomingLaunch } from '@entities/launch/mappers/mapUpcomingLaunch';
import { UpcomingLaunchesDTOSchema } from '@entities/launch/schemas/UpcomingLaunchesDTOSchema';
import type { UpcomingLaunchArgs } from '@entities/launch/types';
import { spaceDevsApiUrls } from '@shared/constants/api';
import 'server-only';

const getUpcomingLaunch = async (args: UpcomingLaunchArgs) => {
  const params = new URLSearchParams({
    limit: args.limit,
    mode: args.mode,
  });

  const response = await fetch(`${spaceDevsApiUrls.BASE}/launches/upcoming?${params.toString()}`, {
    cache: 'no-store',
  });

  if (!response.ok) throw new Error('Failed to fetch upcoming launch');
  const dto: unknown = await response.json();
  const parsedDTO = UpcomingLaunchesDTOSchema.parse(dto);
  return parsedDTO.results.map(mapUpcomingLaunch);
};

export default getUpcomingLaunch;
