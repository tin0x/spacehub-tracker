import React from 'react';
import Container from '@shared/ui/container/Container.tsx';
import { useToggleTitle } from '@shared/hooks/router/useToggleTitle.ts';
import { ArticleListWidget } from '@widgets/article-list-widget';
import { UpcomingLaunchWidget } from '@widgets/upcoming-launch-widget';

const HomePage: React.FC = () => {
  useToggleTitle('Home');

  return (
    <Container className="flex flex-col gap-10 py-8 md:gap-20">
      <UpcomingLaunchWidget />
      <ArticleListWidget pageKey="home" />
    </Container>
  );
};

export default HomePage;
