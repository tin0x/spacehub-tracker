import { LaunchDetailsCard } from '@entities/launch';
import type { CurrentLaunch } from '@entities/launch/types';
import Heading from '@shared/ui/heading/Heading.tsx';

const DetailsLaunchWidget = ({ currentLaunch }: { currentLaunch: CurrentLaunch }) => {
  return (
    <section className="flex-1">
      <Heading className="mb-10 items-start" title={currentLaunch?.launchInfo.name} />
      <LaunchDetailsCard launch={currentLaunch} />
    </section>
  );
};

export default DetailsLaunchWidget;
