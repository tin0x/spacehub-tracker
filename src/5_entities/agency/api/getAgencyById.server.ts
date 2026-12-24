import { mapCurrentAgency } from '@entities/agency/mappers/mapCurrentAgency';
import { CurrentAgencyDTOSchema } from '@entities/agency/schemas/CurrentAgencyDTOSchema';
import { spaceDevsApiUrls } from '@shared/constants/api';
import { cache } from 'react';
import 'server-only';

const getAgencyById = cache(async (id: string) => {
  const response = await fetch(`${spaceDevsApiUrls.BASE}/agencies/${id}`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch the current agency');
  }

  const parsedAgency: unknown = await response.json();
  const rawAgency = CurrentAgencyDTOSchema.parse(parsedAgency);

  return mapCurrentAgency(rawAgency);
});

export default getAgencyById;
