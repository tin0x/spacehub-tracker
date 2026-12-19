'use client'

import React from 'react';
import Container from '@shared/ui/container/Container.tsx';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder.tsx';
import { useToggleTitle } from '@shared/hooks/router/useToggleTitle.ts';
import { useRouter } from 'next/navigation'

const NotFoundPage: React.FC = () => {
  const router = useRouter();
  useToggleTitle('Not Found');

  const handleGoHome = () => router.replace('/');

  return (
    <Container className="flex flex-1 flex-col items-center justify-center py-8">
      <QueryPlaceholder type="invalidPath" onClick={handleGoHome} />
    </Container>
  );
};

export default NotFoundPage;
