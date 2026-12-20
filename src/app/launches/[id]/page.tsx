import getLaunch from '@entities/launch/api/getLaunch.server';
import { DetailsLaunchPage } from '@pages/details-launch-page';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { id } = await params;
  const launch = await getLaunch(id);

  return {
    title: launch.launchInfo.name,
    description: launch.launchInfo.name,
  };
};

const CurrentLaunch = async ({ params }: Props) => {
  const { id } = await params;

  return <DetailsLaunchPage id={id} />;
};

export default CurrentLaunch;
