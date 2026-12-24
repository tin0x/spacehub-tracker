import getAgencyById from '@entities/agency/api/getAgencyById.server';
import Container from '@shared/ui/container/Container.tsx';
import { DetailsAgencyWidget } from '@widgets/details-agency-widget';

const DetailsAgencyPage = async ({ id }: { id: string }) => {
  const currentAgency = await getAgencyById(id);

  return (
    <Container className="flex flex-col justify-center gap-20 py-8">
      <DetailsAgencyWidget initialData={currentAgency} />
    </Container>
  );
};

export default DetailsAgencyPage;
