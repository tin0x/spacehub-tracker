import { mapCurrentSpacecraft } from '@entities/spacecraft/mappers/mapCurrentSpacecraft';
import { CurrentSpacecraftDTOSchema } from '@entities/spacecraft/schemas/CurrentSpacecraftDTOSchema';
import { spaceDevsApiUrls } from '@shared/constants/api';
import { cache } from 'react';
import 'server-only';

const getSpacecraftById = cache(async (id: string) => {
  const response = await fetch(`${spaceDevsApiUrls.BASE}/spacecraft/${id}`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch the current spacecraft');
  }

  const parsedSpacecraft: unknown = await response.json();
  const rawSpacecraft = CurrentSpacecraftDTOSchema.parse(parsedSpacecraft);

  return mapCurrentSpacecraft(rawSpacecraft);
});

export default getSpacecraftById;
