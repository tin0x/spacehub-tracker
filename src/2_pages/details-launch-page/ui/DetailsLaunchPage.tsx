import getLaunch from '@entities/launch/api/getLaunch.server';
import Container from '@shared/ui/container/Container.tsx';
import { DetailsLaunchWidget } from '@widgets/details-launch-widget';

const DetailsLaunchPage = async ({ id }: { id: string }) => {
  const currentLaunch = await getLaunch(id);

  return (
    <Container className="flex flex-col justify-center gap-20 py-8">
      <DetailsLaunchWidget currentLaunch={currentLaunch} />
    </Container>
  );
};

export default DetailsLaunchPage;
