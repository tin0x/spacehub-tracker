import { AgenciesListPage } from '@pages/agencies-list-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Agencies',
  description: 'Browse and sort well-known space agencies.',
};

const Agencies = () => {
  return <AgenciesListPage />;
};

export default Agencies;
