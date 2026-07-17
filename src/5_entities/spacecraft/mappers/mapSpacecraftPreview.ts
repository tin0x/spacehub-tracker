import type { SpacecraftPreview, SpacecraftPreviewDTO } from '@entities/spacecraft/types.ts';

export const mapSpacecraftPreview = (dto: SpacecraftPreviewDTO): SpacecraftPreview => ({
  id: dto.id,
  name: dto.name,
  agency: dto.spacecraft_config?.agency.name ?? 'unknown',
  image: {
    name: dto.image?.name ?? dto.name,
    url: dto.image?.thumbnail_url,
  },
});
