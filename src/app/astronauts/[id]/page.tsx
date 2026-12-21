import getAstronautById from '@entities/astronaut/api/getAstronautById.server';
import { DetailsAstronautPage } from '@pages/details-astronaut-page';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { id } = await params;
  const currentAstronaut = await getAstronautById(id);

  return {
    title: currentAstronaut.basicInfo.name,
    description: currentAstronaut.basicInfo.bio,
  };
};

const CurrentAstronaut = async ({ params }: Props) => {
  const { id } = await params;

  return <DetailsAstronautPage id={id} />;
};

export default CurrentAstronaut;
