import { SpacecraftDetailsCard } from '@entities/spacecraft';
import type { CurrentSpacecraft } from '@entities/spacecraft/types';
import Heading from '@shared/ui/heading/Heading.tsx';

const DetailsSpacecraftWidget = ({ initialData: data }: { initialData: CurrentSpacecraft }) => {
  return (
    <section>
      <Heading className="mb-10 items-start" title={data.basicInfo.name || data.config.name} />
      <SpacecraftDetailsCard spacecraft={data} />
    </section>
  );
};

export default DetailsSpacecraftWidget;
