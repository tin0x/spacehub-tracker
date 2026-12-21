import { mapAstronaut } from '@entities/astronaut/mappers/mapAstronaut';
import { AstronautDTOSchema } from '@entities/astronaut/schemas/AstronautDTOSchema';
import { spaceDevsApiUrls } from '@shared/constants/api';
import { cache } from 'react';
import 'server-only';

const getAstronautById = cache(async (id: string) => {
  const response = await fetch(`${spaceDevsApiUrls.BASE}/astronauts/${id}`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch the current astronaut');
  }

  const parsedAstronaut = await response.json();
  const rawAstronaut = AstronautDTOSchema.parse(parsedAstronaut);

  return mapAstronaut(rawAstronaut);
});

export default getAstronautById;
