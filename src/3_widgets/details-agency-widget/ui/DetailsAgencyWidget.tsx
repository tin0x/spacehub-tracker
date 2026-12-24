import { AgencyDetailsCard } from '@entities/agency';
import type { CurrentAgency } from '@entities/agency/types';
import Heading from '@shared/ui/heading/Heading.tsx';

const DetailsAgencyWidget = ({ initialData: data }: { initialData: CurrentAgency }) => {
  return (
    <section>
      <Heading className="mb-10 items-start" title={data.name} />
      <AgencyDetailsCard agency={data} />
    </section>
  );
};

export default DetailsAgencyWidget;
