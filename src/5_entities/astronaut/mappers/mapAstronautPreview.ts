import type { AstronautPreview } from '@entities/astronaut/types.ts';
import type { AstronautPreviewDTO } from '@entities/astronaut/schemas/AstronautPreviewsDTOSchema.ts';

export const mapAstronautPreview = (dto: AstronautPreviewDTO): AstronautPreview => ({
  id: dto.id,
  name: dto.name,
  image: {
    alt: dto.image?.name ?? dto.name,
    url: dto.image?.thumbnail_url ?? '',
  },
  agency: {
    shortName: dto.agency?.abbrev ?? 'unknown',
  },
});
