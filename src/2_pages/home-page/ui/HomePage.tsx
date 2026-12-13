import Container from '@shared/ui/container/Container.tsx';
import { ArticleListWidget } from '@widgets/article-list-widget';
import { UpcomingLaunchWidget } from '@widgets/upcoming-launch-widget';
import React from 'react';

const HomePage: React.FC = () => {
  return (
    <Container className="flex flex-col gap-10 py-8 md:gap-20">
      <UpcomingLaunchWidget />
      <ArticleListWidget pageKey="home" />
    </Container>
  );
};

export default HomePage;
