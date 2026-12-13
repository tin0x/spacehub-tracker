import { HomePage } from '@pages/home-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SpaceHub | Home',
};

const Home = () => {
  return <HomePage />;
};

export default Home;
