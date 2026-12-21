import { SpacecraftsListPage } from '@pages/spacecrafts-list-page';
import type { Metadata } from 'next';

export const metadate: Metadata = {
  title: 'Spacecrafts',
  description: 'Browse and filter the well-known spacecraft you need.',
};

const Spacecrafts = () => {
  return <SpacecraftsListPage />;
};

export default Spacecrafts;
