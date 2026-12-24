import getAgencies from '@entities/agency/api/getAgencies.server';
import Container from '@shared/ui/container/Container.tsx';
import { AgencyListWidget } from '@widgets/agency-list-widget';
import { ContentFilterWidget } from '@widgets/content-filter-widget';

const initialArgs = {
  limit: 10,
  offset: 0,
  ordering: '-total_launch_count',
  typeId: 1,
  mode: 'normal',
};

const AgenciesListPage = async () => {
  const agencies = await getAgencies(initialArgs);

  return (
    <Container className="flex flex-col gap-20 py-8">
      <ContentFilterWidget pageKey="agencies" />
      <AgencyListWidget initialArgs={initialArgs} initialData={agencies} />
    </Container>
  );
};

export default AgenciesListPage;
