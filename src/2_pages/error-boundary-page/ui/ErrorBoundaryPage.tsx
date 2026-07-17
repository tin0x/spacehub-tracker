import React from 'react';
import Container from '@shared/ui/container/Container.tsx';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder.tsx';
import { useNavigate } from 'react-router-dom';
import { useToggleTitle } from '@shared/hooks/router/useToggleTitle.ts';

const ErrorBoundaryPage: React.FC = () => {
  useToggleTitle('Critical Error');
  const navigate = useNavigate();

  return (
    <Container className="flex flex-col justify-center py-8">
      <QueryPlaceholder type="errorBoundary" onClick={() => navigate('/')} />
    </Container>
  );
};

export default ErrorBoundaryPage;
