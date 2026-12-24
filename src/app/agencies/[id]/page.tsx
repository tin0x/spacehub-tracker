import getAgencyById from '@entities/agency/api/getAgencyById.server';
import { DetailsAgencyPage } from '@pages/details-agency-page';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { id } = await params;
  const currentAgency = await getAgencyById(id);

  return {
    title: currentAgency.name,
    description: currentAgency.description,
  };
};

const CurrentAgency = async ({ params }: Props) => {
  const { id } = await params;

  return <DetailsAgencyPage id={id} />;
};

export default CurrentAgency;
