import { mapCurrentLaunch } from '@entities/launch/mappers/mapCurrentLaunch';
import { CurrentLaunchDTOSchema } from '@entities/launch/schemas/CurrentLaunchDTOSchema';
import { spaceDevsApiUrls } from '@shared/constants/api';
import { cache } from 'react';
import 'server-only';

const getLaunch = cache(async (id: string) => {
  const response = await fetch(`${spaceDevsApiUrls.BASE}/launches/${id}`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch the current launch');
  }

  const parsedLaunch: unknown = await response.json();
  const rawLaunch = CurrentLaunchDTOSchema.parse(parsedLaunch);
  return mapCurrentLaunch(rawLaunch);
});

export default getLaunch;
