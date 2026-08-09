import React from 'react';
import Container from '@shared/ui/container/Container.tsx';
import { useToggleTitle } from '@shared/hooks/router/useToggleTitle.ts';
import { ContentFilterWidget } from '@widgets/content-filter-widget';
import { LaunchListWidget } from '@widgets/launch-list-widget';

const LaunchesListPage: React.FC = () => {
  useToggleTitle('Launches');

  return (
    <Container className="flex flex-col gap-20 py-8">
      <ContentFilterWidget pageKey="launches" />
      <LaunchListWidget />
    </Container>
  );
};

export default LaunchesListPage;
