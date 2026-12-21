import { NewsListPage } from '@pages/news-list-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'News',
  description: 'View the latest news about space and everything related to it.',
};

const News = () => {
  return <NewsListPage />;
};

export default News;
