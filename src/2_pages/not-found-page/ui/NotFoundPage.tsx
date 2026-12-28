'use client';

import Container from '@shared/ui/container/Container.tsx';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder.tsx';
import { useRouter } from 'next/navigation';
import React from 'react';

const NotFoundPage: React.FC = () => {
  const router = useRouter();
  const handleGoHome = () => router.replace('/');

  return (
    <Container className="flex flex-1 flex-col items-center justify-center py-8">
      <QueryPlaceholder type="invalidPath" onClick={handleGoHome} />
    </Container>
  );
};

export default NotFoundPage;
