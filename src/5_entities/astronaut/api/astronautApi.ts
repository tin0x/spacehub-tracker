import { baseSpaceDevsApi } from '@shared/api/baseSpaceDevsApi.ts';
import type { Astronaut, AstronautArgs, AstronautPreviewArgs, AstronautPreviews } from '@entities/astronaut/types.ts';
import { mapAstronautPreview } from '@entities/astronaut/mappers/mapAstronautPreview.ts';
import { mapAstronaut } from '@entities/astronaut/mappers/mapAstronaut.ts';
import { AstronautPreviewsDTOSchema } from '@entities/astronaut/schemas/AstronautPreviewsDTOSchema.ts';
import { AstronautDTOSchema } from '@entities/astronaut/schemas/AstronautDTOSchema.ts';

const astronautApi = baseSpaceDevsApi.injectEndpoints({
  endpoints: (build) => ({
    getAstronautsByNavigation: build.query<AstronautPreviews, AstronautPreviewArgs>({
      query: ({ limit, offset, ordering, statusIds, search }) => ({
        url: '/astronauts',
        params: {
          limit,
          offset,
          ordering,
          status_ids: statusIds,
          search,
          mode: 'list',
        },
      }),
      transformResponse: (response: unknown): AstronautPreviews => {
        const dto = AstronautPreviewsDTOSchema.parse(response);
        const astronauts = dto.results.map(mapAstronautPreview);
        return { count: dto.count, results: astronauts };
      },
    }),
    getAstronautById: build.query<Astronaut, AstronautArgs>({
      query: ({ astronautId }) => ({
        url: `/astronauts/${astronautId}`,
        params: {
          mode: 'normal',
        },
      }),
      transformResponse: (response: unknown): Astronaut => {
        const dto = AstronautDTOSchema.parse(response);
        return mapAstronaut(dto);
      },
    }),
  }),
});

export const { useGetAstronautsByNavigationQuery, useGetAstronautByIdQuery } = astronautApi;
