import getAstronauts from '@entities/astronaut/api/getAstronauts.server';
import type { AstronautPreviewArgs } from '@entities/astronaut/types';
import Container from '@shared/ui/container/Container.tsx';
import { AstronautListWidget } from '@widgets/astronaut-list-widget';

const initialArgs: AstronautPreviewArgs = {
  limit: 10,
  offset: 0,
  ordering: '-time_in_space',
  statusIds: 1,
};

const AstronautsListPage = async () => {
  const astronauts = await getAstronauts(initialArgs);

  return (
    <Container className="flex flex-col gap-20 py-8">
      <AstronautListWidget initialData={astronauts} initialArgs={initialArgs} />
    </Container>
  );
};

export default AstronautsListPage;
