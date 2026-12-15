import { getLaunches } from '@entities/launch/api/getLaunches.server';
import Container from '@shared/ui/container/Container.tsx';
import { ContentFilterWidget } from '@widgets/content-filter-widget';
import { LaunchListWidget } from '@widgets/launch-list-widget';

const initialArgs = {
  ordering: '-last_updated',
  status: 1,
  search: '',
  offset: 0,
};

const LaunchesListPage = async () => {
  const initialData = await getLaunches(initialArgs);

  return (
    <Container className="flex flex-col gap-20 py-8">
      <ContentFilterWidget pageKey="launches" />
      <LaunchListWidget initialData={initialData} initialArgs={initialArgs} />
    </Container>
  );
};

export default LaunchesListPage;
