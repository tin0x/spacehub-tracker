'use client';

import { store } from '@app/store/store.ts';
import useScrollToTop from '@shared/hooks/ui/useScrollToTop';
import * as React from 'react';
import { Provider } from 'react-redux';

const ReduxProvider = ({ children }: { children: React.ReactNode }) => {
  useScrollToTop();

  return <Provider store={store}>{children}</Provider>;
};

export default ReduxProvider;
