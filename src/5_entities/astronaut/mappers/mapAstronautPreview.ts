import type { AstronautPreview, AstronautPreviewDTO } from '@entities/astronaut/types.ts';

export const mapAstronautPreview = (dto: AstronautPreviewDTO): AstronautPreview => ({
  id: dto.id,
  name: dto?.name || 'unknown',
  image: {
    alt: dto.image?.name ?? dto?.name ?? 'unknown',
    url: dto.image?.thumbnail_url,
  },
  agency: {
    shortName: dto?.agency?.abbrev ?? 'unknown',
  },
});
