import type { LaunchPreview, LaunchPreviewDTO } from '@entities/launch/types.ts';

export const mapLaunchPreview = (dto: LaunchPreviewDTO): LaunchPreview => ({
  id: dto.id,
  name: dto.name,
  status: dto.status?.abbrev ?? 'unknown',
  image: dto.image?.thumbnail_url,
});
