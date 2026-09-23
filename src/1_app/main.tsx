import App from '@app/App.tsx';
import ReduxProvider from '@app/providers/ReduxProvider';
import '@app/styles/tailwind.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReduxProvider>
      <App />
    </ReduxProvider>
  </StrictMode>,
);
