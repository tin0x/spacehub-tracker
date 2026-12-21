import getSpacecraftById from '@entities/spacecraft/api/getSpacecraftById.server';
import { DetailsSpacecraftPage } from '@pages/details-spacecraft-page';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { id } = await params;
  const currentSpacecraft = await getSpacecraftById(id);

  return {
    title: currentSpacecraft.basicInfo.name,
    description: currentSpacecraft.basicInfo.description,
  };
};

const CurrentSpacecraft = async ({ params }: Props) => {
  const { id } = await params;

  return <DetailsSpacecraftPage id={id} />;
};

export default CurrentSpacecraft;
