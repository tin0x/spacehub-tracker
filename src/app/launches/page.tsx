import { LaunchesListPage } from '@pages/launches-list-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Launches',
  description:
    'Explore space launches, filter them by your preferences, and discover detailed information about each mission.',
};

const Launches = () => {
  return <LaunchesListPage />;
};

export default Launches;
