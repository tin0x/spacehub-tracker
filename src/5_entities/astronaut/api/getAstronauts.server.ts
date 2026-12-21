import { mapAstronautPreview } from '@entities/astronaut/mappers/mapAstronautPreview';
import { AstronautPreviewsDTOSchema } from '@entities/astronaut/schemas/AstronautPreviewsDTOSchema';
import type { AstronautPreviewArgs } from '@entities/astronaut/types';
import { spaceDevsApiUrls } from '@shared/constants/api';
import normalizeSearchParams from '@shared/lib/utils/normalizeSearchParams';
import 'server-only';

const getAstronauts = async (params: AstronautPreviewArgs) => {
  const normalizedParams = normalizeSearchParams(params);
  const response = await fetch(`${spaceDevsApiUrls.BASE}/astronauts?${normalizedParams}`);

  if (!response.ok) {
    throw new Error('Failed to fetch the astronauts');
  }

  const parsedAstronauts: unknown = await response.json();
  const rawAstronauts = AstronautPreviewsDTOSchema.parse(parsedAstronauts);
  const astronauts = rawAstronauts.results.map(mapAstronautPreview);

  return { count: rawAstronauts.count, results: astronauts };
};

export default getAstronauts;
