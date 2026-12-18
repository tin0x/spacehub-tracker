'use client';

import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';

const Error = ({ reset }: { error: Error & { digest?: string }; reset: () => void }) => {
  return (
    <section className='w-dvw flex justify-center items-center'>
      <QueryPlaceholder type="error" onClick={reset} />
    </section>
  );
};

export default Error;

