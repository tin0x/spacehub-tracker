import type { SpacecraftPreview } from '@entities/spacecraft/types.ts';
import type { SpacecraftPreviewDTO } from '@entities/spacecraft/schemas/SpacecraftPreviewsDTOSchema.ts';

export const mapSpacecraftPreview = (dto: SpacecraftPreviewDTO): SpacecraftPreview => ({
  id: dto.id,
  name: dto.name,
  agency: dto.spacecraft_config?.agency.name ?? 'unknown',
  image: {
    name: dto.image?.name ?? dto.name,
    url: dto.image?.thumbnail_url ?? '',
  },
});
