import { HomePage } from '@pages/home-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SpaceHub | Home',
  description: 'Explore upcoming space launches, missions and the latest space news.',
};

const Home = () => {
  return <HomePage />;
};

export default Home;
