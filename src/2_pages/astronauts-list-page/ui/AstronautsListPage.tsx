import React from 'react';
import Container from '@shared/ui/container/Container.tsx';
import AstronautListWidget from '@widgets/astronaut-list-widget/ui/AstronautListWidget.tsx';
import { useToggleTitle } from '@shared/hooks/router/useToggleTitle.ts';

const AstronautsListPage: React.FC = () => {
  useToggleTitle('Astronauts');

  return (
    <Container className="flex flex-col gap-20 py-8">
      <AstronautListWidget />
    </Container>
  );
};

export default AstronautsListPage;
