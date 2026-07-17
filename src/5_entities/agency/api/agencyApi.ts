import { baseSpaceDevsApi } from '@shared/api/baseSpaceDevsApi.ts';
import type { AgencyPreviewArgs, AgencyPreviews, CurrentAgency, CurrentAgencyArgs } from '@entities/agency/types.ts';
import { mapAgencyPreview } from '@entities/agency/mappers/mapAgencyPreview.ts';
import { mapCurrentAgency } from '@entities/agency/mappers/mapCurrentAgency.ts';
import { AgencyPreviewsDTOSchema } from '@entities/agency/schemas/AgencyPreviewsDTOSchema.ts';
import { CurrentAgencyDTOSchema } from '@entities/agency/schemas/CurrentAgencyDTOSchema.ts';

const agencyApi = baseSpaceDevsApi.injectEndpoints({
  endpoints: (build) => ({
    getAgenciesByNavigation: build.query<AgencyPreviews, AgencyPreviewArgs>({
      query: ({ limit, offset, ordering, search, typeId }) => ({
        url: '/agencies',
        params: {
          limit,
          offset,
          ordering,
          search,
          type__id: typeId,
          mode: 'normal',
        },
      }),
      transformResponse: (response: unknown): AgencyPreviews => {
        const dto = AgencyPreviewsDTOSchema.parse(response);
        const agencies = dto.results.map(mapAgencyPreview);
        return { count: dto.count, results: agencies };
      },
    }),
    getAgencyById: build.query<CurrentAgency, CurrentAgencyArgs>({
      query: ({ agencyId }) => ({
        url: `/agencies/${agencyId}`,
      }),
      transformResponse: (response: unknown): CurrentAgency => {
        const dto = CurrentAgencyDTOSchema.parse(response);
        return mapCurrentAgency(dto);
      },
    }),
  }),
});

export const { useGetAgenciesByNavigationQuery, useGetAgencyByIdQuery } = agencyApi;
