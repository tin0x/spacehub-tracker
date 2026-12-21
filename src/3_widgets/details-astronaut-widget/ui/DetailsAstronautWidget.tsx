import { AstronautDetailsCard } from '@entities/astronaut';
import type { Astronaut } from '@entities/astronaut/types';
import Heading from '@shared/ui/heading/Heading.tsx';

const DetailsAstronautWidget = ({ initialData: data }: { initialData: Astronaut }) => {
  return (
    <section>
      <Heading className="mb-10 items-start" title={data?.basicInfo?.name || 'Astronaut'} />
      <AstronautDetailsCard astronaut={data} />
    </section>
  );
};

export default DetailsAstronautWidget;
