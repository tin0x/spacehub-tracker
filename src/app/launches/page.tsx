import { LaunchesListPage } from '@pages/launches-list-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Launches',
};

const Launches = () => {
  return <LaunchesListPage />;
};

export default Launches;
