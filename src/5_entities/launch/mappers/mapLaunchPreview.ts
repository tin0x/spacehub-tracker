import type { LaunchPreview } from '@entities/launch/types.ts';
import type { LaunchPreviewDTO } from '@entities/launch/schemas/LaunchPreviewsDTOSchema.ts';

export const mapLaunchPreview = (dto: LaunchPreviewDTO): LaunchPreview => ({
  id: dto.id,
  name: dto.name,
  status: dto.status?.abbrev ?? 'unknown',
  image: dto.image?.thumbnail_url ?? '',
});
