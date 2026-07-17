import type { AgencyPreviewDTO } from '@entities/agency/schemas/AgencyPreviewsDTOSchema.ts';
import type { AgencyPreview } from '@entities/agency/types.ts';

export const mapAgencyPreview = (dto: AgencyPreviewDTO): AgencyPreview => ({
  id: dto.id,
  name: dto?.name ?? 'unknown',
  country: dto.country?.[0]?.alpha_3_code ?? 'unknown',
  logo: {
    name: dto.logo?.name ?? dto?.name ?? 'unknown',
    url: dto.logo?.thumbnail_url ?? '',
  },
});
