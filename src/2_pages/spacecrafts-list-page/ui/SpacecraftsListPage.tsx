import React from 'react';
import Container from '@shared/ui/container/Container.tsx';
import { useToggleTitle } from '@shared/hooks/router/useToggleTitle.ts';
import { ContentFilterWidget } from '@widgets/content-filter-widget';
import { SpacecraftListWidget } from '@widgets/spacecraft-list-widget';

const SpacecraftsListPage: React.FC = () => {
  useToggleTitle('Spacecrafts');

  return (
    <Container className="flex flex-col gap-20 py-8">
      <ContentFilterWidget pageKey="spacecrafts" />
      <SpacecraftListWidget />
    </Container>
  );
};

export default SpacecraftsListPage;
