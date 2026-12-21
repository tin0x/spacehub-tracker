import getSpacecraftById from '@entities/spacecraft/api/getSpacecraftById.server';
import Container from '@shared/ui/container/Container.tsx';
import { DetailsSpacecraftWidget } from '@widgets/details-spacecraft-widget';

const DetailsSpacecraftPage = async ({ id }: { id: string }) => {
  const currentSpacecraft = await getSpacecraftById(id);

  return (
    <Container className="flex flex-col justify-center gap-20 py-8">
      <DetailsSpacecraftWidget initialData={currentSpacecraft} />
    </Container>
  );
};

export default DetailsSpacecraftPage;
