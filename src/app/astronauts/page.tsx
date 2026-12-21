import { AstronautsListPage } from '@pages/astronauts-list-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Astronauts',
  description: 'Learn about famous astronauts and their achievements.',
};

const Astronauts = () => {
  return <AstronautsListPage />;
};

export default Astronauts;
