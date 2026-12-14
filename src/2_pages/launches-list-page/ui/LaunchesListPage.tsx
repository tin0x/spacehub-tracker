import React from 'react';
import Container from '@shared/ui/container/Container.tsx';
import { ContentFilterWidget } from '@widgets/content-filter-widget';
import { LaunchListWidget } from '@widgets/launch-list-widget';

const LaunchesListPage: React.FC = () => {
  
  return (
    <Container className="flex flex-col gap-20 py-8">
      <ContentFilterWidget pageKey="launches" />
      <LaunchListWidget />
    </Container>
  );
};

export default LaunchesListPage;
