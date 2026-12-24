import { mapAgencyPreview } from '@entities/agency/mappers/mapAgencyPreview';
import { AgencyPreviewsDTOSchema } from '@entities/agency/schemas/AgencyPreviewsDTOSchema';
import type { AgencyPreviewArgs } from '@entities/agency/types';
import { spaceDevsApiUrls } from '@shared/constants/api';
import normalizeSearchParams from '@shared/lib/utils/normalizeSearchParams';
import 'server-only';

const getAgencies = async (params: AgencyPreviewArgs) => {
  const normalizedParams = normalizeSearchParams({ ...params, type_id: params.typeId });

  const response = await fetch(`${spaceDevsApiUrls.BASE}/agencies?${normalizedParams}`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch the agencies');
  }

  const parsedAgencies: unknown = await response.json();
  const rawAgencies = AgencyPreviewsDTOSchema.parse(parsedAgencies);
  const agencies = rawAgencies.results.map(mapAgencyPreview);

  return { count: rawAgencies.count, results: agencies };
};

export default getAgencies;
