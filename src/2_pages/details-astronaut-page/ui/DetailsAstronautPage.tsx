import getAstronautById from '@entities/astronaut/api/getAstronautById.server';
import Container from '@shared/ui/container/Container.tsx';
import { DetailsAstronautWidget } from '@widgets/details-astronaut-widget';

const DetailsAstronautPage = async ({ id }: { id: string }) => {
  const currentAstronaut = await getAstronautById(id);

  return (
    <Container className="flex flex-col justify-center gap-20 py-8">
      <DetailsAstronautWidget initialData={currentAstronaut} />
    </Container>
  );
};

export default DetailsAstronautPage;
