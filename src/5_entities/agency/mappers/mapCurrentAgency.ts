import type { CurrentAgencyDTO } from '@entities/agency/schemas/CurrentAgencyDTOSchema.ts';
import type { CurrentAgency } from '@entities/agency/types.ts';

export const mapCurrentAgency = (dto: CurrentAgencyDTO): CurrentAgency => ({
  name: dto.name,
  type: dto.type.name,
  country: dto.country?.[0]?.name ?? 'unknown',
  description: dto.description ?? 'unknown',
  admin: dto?.administrator ?? 'unknown',
  launchers: dto?.launchers || 'unknown',
  foundingYear: dto?.founding_year ? dto?.founding_year.toString() : 'unknown',
  image: dto.image?.image_url ?? '',
  logo: {
    name: dto?.logo?.name ?? dto?.name ?? 'unknown',
    url: dto?.logo?.image_url ?? '',
  },
  totalLaunchCount: dto.total_launch_count ?? 0,
  successfulLaunches: dto.successful_launches ?? 0,
  failedLaunches: dto.failed_launches ?? 0,
});
