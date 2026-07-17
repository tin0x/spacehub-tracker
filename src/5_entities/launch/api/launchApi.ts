import { baseSpaceDevsApi } from '@shared/api/baseSpaceDevsApi.ts';
import type {
  CurrentLaunch,
  CurrentLaunchArgs,
  LaunchesPreview,
  LaunchPreviewArgs,
  UpcomingLaunch,
} from '@entities/launch/types.ts';
import { mapLaunchPreview } from '@entities/launch/mappers/mapLaunchPreview.ts';
import { mapUpcomingLaunch } from '@entities/launch/mappers/mapUpcomingLaunch.ts';
import { mapCurrentLaunch } from '@entities/launch/mappers/mapCurrentLaunch.ts';
import { LaunchPreviewsDTOSchema } from '@entities/launch/schemas/LaunchPreviewsDTOSchema.ts';
import { CurrentLaunchDTOSchema } from '@entities/launch/schemas/CurrentLaunchDTOSchema.ts';
import { UpcomingLaunchesDTOSchema } from '@entities/launch/schemas/UpcomingLaunchesDTOSchema.ts';

const launchApi = baseSpaceDevsApi.injectEndpoints({
  endpoints: (build) => ({
    getLaunchesByNavigation: build.query<LaunchesPreview, LaunchPreviewArgs>({
      query: ({ offset, ordering, status, search }) => ({
        url: '/launches',
        params: {
          ordering,
          status,
          search,
          offset,
          limit: 10,
          mode: 'list',
        },
      }),
      transformResponse: (response: unknown): LaunchesPreview => {
        const dto = LaunchPreviewsDTOSchema.parse(response);
        const launches = dto.results.map(mapLaunchPreview);
        return { count: dto.count, launches };
      },
    }),
    getLaunchById: build.query<CurrentLaunch, CurrentLaunchArgs>({
      query: ({ launchId }) => ({
        url: `/launches/${launchId}`,
      }),
      transformResponse: (response: unknown): CurrentLaunch => {
        const dto = CurrentLaunchDTOSchema.parse(response);
        return mapCurrentLaunch(dto);
      },
    }),
    getUpcomingLaunch: build.query<UpcomingLaunch[], void>({
      query: () => ({
        url: '/launches/upcoming',
        params: {
          limit: 5,
          mode: 'detailed',
        },
      }),
      transformResponse: (response: unknown): UpcomingLaunch[] => {
        const dto = UpcomingLaunchesDTOSchema.parse(response);
        return dto.results.map(mapUpcomingLaunch);
      },
    }),
  }),
});

export const { useGetLaunchesByNavigationQuery, useGetLaunchByIdQuery, useGetUpcomingLaunchQuery } = launchApi;
