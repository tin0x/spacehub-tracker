import ReduxProvider from '@app/providers/ReduxProvider';
import '@app/styles/tailwind.css';
import { FooterWidget } from '@widgets/footer-widget';
import { HeaderWidget } from '@widgets/header-widget';
import { NavigationListWidget } from '@widgets/navigation-list-widget';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'SpaceHub',
    template: 'SpaceHub | %s',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-background text-text-primary grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr_auto]">
        <ReduxProvider>
          <HeaderWidget slot={<NavigationListWidget />} />
          <main className="flex">{children}</main>
          <FooterWidget />
        </ReduxProvider>
      </body>
    </html>
  );
};

export default RootLayout;
