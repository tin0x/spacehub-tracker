import { mapSpacecraftPreview } from '@entities/spacecraft/mappers/mapSpacecraftPreview';
import { SpacecraftPreviewsDTOSchema } from '@entities/spacecraft/schemas/SpacecraftPreviewsDTOSchema';
import type { SpacecraftPreviewArgs } from '@entities/spacecraft/types';
import { spaceDevsApiUrls } from '@shared/constants/api';
import 'server-only';

const getSpacecrafts = async (params: SpacecraftPreviewArgs) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      normalizedParams.set(key, String(value));
    }
  });

  const response = await fetch(`${spaceDevsApiUrls.BASE}/spacecraft?${normalizedParams.toString()}`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch the spacecrafts');
  }

  const parsedSpacecrafts: unknown = await response.json();
  const rawSpacecrafts = SpacecraftPreviewsDTOSchema.parse(parsedSpacecrafts);
  const spacecrafts = rawSpacecrafts.results.map(mapSpacecraftPreview);

  return { count: rawSpacecrafts.count, results: spacecrafts };
};

export default getSpacecrafts;
