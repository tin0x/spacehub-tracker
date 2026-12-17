import ReduxProvider from '@app/providers/ReduxProvider';
import '@app/styles/tailwind.css';
import { cn } from '@shared/lib/utils/cn';
import { FooterWidget } from '@widgets/footer-widget';
import { HeaderWidget } from '@widgets/header-widget';
import { NavigationListWidget } from '@widgets/navigation-list-widget';
import type { Metadata } from 'next';
import localFont from 'next/font/local';

export const metadata: Metadata = {
  title: {
    default: 'SpaceHub',
    template: 'SpaceHub | %s',
  },
  description: 'Your space exploration hub.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'SpaceHub',
    description: 'Your space exploration hub.',
    images: ['/preview.webp'],
    type: 'website',
  },
};

const spaceGrotesk = localFont({
  src: '../6_shared/assets/fonts/SpaceGrotesk-VariableFont_wght.woff2',
  variable: '--font-space-grotesk',
  weight: '400 700',
});

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body
        className={cn(
          'bg-background text-text-primary grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr_auto]',
          spaceGrotesk.className,
        )}
      >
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
