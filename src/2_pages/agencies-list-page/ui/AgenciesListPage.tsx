import React from 'react';
import Container from '@shared/ui/container/Container.tsx';
import { useToggleTitle } from '@shared/hooks/router/useToggleTitle.ts';
import { AgencyListWidget } from '@widgets/agency-list-widget';
import { ContentFilterWidget } from '@widgets/content-filter-widget';

const AgenciesListPage: React.FC = () => {
  useToggleTitle('Agencies');

  return (
    <Container className="flex flex-col gap-20 py-8">
      <ContentFilterWidget pageKey="agencies" />
      <AgencyListWidget />
    </Container>
  );
};

export default AgenciesListPage;
