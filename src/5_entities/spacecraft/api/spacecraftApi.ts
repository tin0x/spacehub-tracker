import { baseSpaceDevsApi } from '@shared/api/baseSpaceDevsApi.ts';
import type {
  CurrentSpacecraft,
  CurrentSpacecraftArgs,
  SpacecraftPreviewArgs,
  SpacecraftPreviews,
} from '@entities/spacecraft/types.ts';
import { mapSpacecraftPreview } from '@entities/spacecraft/mappers/mapSpacecraftPreview.ts';
import { mapCurrentSpacecraft } from '@entities/spacecraft/mappers/mapCurrentSpacecraft.ts';
import { SpacecraftPreviewsDTOSchema } from '@entities/spacecraft/schemas/SpacecraftPreviewsDTOSchema.ts';
import { CurrentSpacecraftDTOSchema } from '@entities/spacecraft/schemas/CurrentSpacecraftDTOSchema.ts';

const spacecraftApi = baseSpaceDevsApi.injectEndpoints({
  endpoints: (build) => ({
    getSpacecraftByNavigation: build.query<SpacecraftPreviews, SpacecraftPreviewArgs>({
      query: ({ limit, offset, status, ordering, search }) => ({
        url: '/spacecraft',
        params: {
          limit,
          offset,
          status,
          ordering,
          search,
          is_placeholder: false,
          mode: 'normal',
        },
      }),
      transformResponse: (response: unknown): SpacecraftPreviews => {
        const dto = SpacecraftPreviewsDTOSchema.parse(response);
        const spacecrafts = dto.results.map(mapSpacecraftPreview);
        return { count: dto.count, results: spacecrafts };
      },
    }),
    getSpacecraftById: build.query<CurrentSpacecraft, CurrentSpacecraftArgs>({
      query: ({ spacecraftId }) => ({
        url: `/spacecraft/${spacecraftId}`,
      }),
      transformResponse: (response: unknown): CurrentSpacecraft => {
        const dto = CurrentSpacecraftDTOSchema.parse(response);
        return mapCurrentSpacecraft(dto);
      },
    }),
  }),
});

export const { useGetSpacecraftByNavigationQuery, useGetSpacecraftByIdQuery } = spacecraftApi;
