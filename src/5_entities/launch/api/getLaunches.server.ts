import { mapLaunchPreview } from '@entities/launch/mappers/mapLaunchPreview';
import { LaunchPreviewsDTOSchema } from '@entities/launch/schemas/LaunchPreviewsDTOSchema';
import type { LaunchPreviewArgs } from '@entities/launch/types';
import { spaceDevsApiUrls } from '@shared/constants/api';
import 'server-only';

const getLaunches = async (args: LaunchPreviewArgs) => {
  const params = new URLSearchParams({
    ordering: args.ordering,
    status: String(args.status),
    search: args.search ?? '',
    offset: String(args.offset),
    limit: '10',
    mode: 'list',
  });

  const response = await fetch(`${spaceDevsApiUrls.BASE}/launches?${params.toString()}`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch launches');
  }

  const responseData: unknown = await response.json();
  const dto = LaunchPreviewsDTOSchema.parse(responseData);

  return {
    count: dto.count,
    launches: dto.results.map(mapLaunchPreview),
  };
};

export default getLaunches;
