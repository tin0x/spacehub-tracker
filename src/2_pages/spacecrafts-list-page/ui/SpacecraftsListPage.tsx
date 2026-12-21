import getSpacecrafts from '@entities/spacecraft/api/getSpacecrafts.server';
import type { SpacecraftPreviewArgs } from '@entities/spacecraft/types';
import Container from '@shared/ui/container/Container.tsx';
import { ContentFilterWidget } from '@widgets/content-filter-widget';
import { SpacecraftListWidget } from '@widgets/spacecraft-list-widget';

const initialArgs: SpacecraftPreviewArgs = {
  limit: 10,
  offset: 0,
  status: 1,
  ordering: '-flights_count',
  is_placeholder: false,
  mode: 'normal',
};

const SpacecraftsListPage = async () => {
  const spacecrafts = await getSpacecrafts(initialArgs);

  return (
    <Container className="flex flex-col gap-20 py-8">
      <ContentFilterWidget pageKey="spacecrafts" />
      <SpacecraftListWidget initialArgs={initialArgs} initialData={spacecrafts} />
    </Container>
  );
};

export default SpacecraftsListPage;
