import React from 'react';
import Container from '@shared/ui/container/Container.tsx';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder.tsx';
import { useNavigate } from 'react-router-dom';

const ErrorBoundaryPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container className="flex flex-col justify-center py-8">
      <QueryPlaceholder type="errorBoundary" onClick={() => navigate('/')} />
    </Container>
  );
};

export default ErrorBoundaryPage;
