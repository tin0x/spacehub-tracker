'use client';

import useScrollToTop from '@shared/hooks/ui/useScrollToTop.ts';
import { FooterWidget } from '@widgets/footer-widget';
import { HeaderWidget } from '@widgets/header-widget';
import { NavigationListWidget } from '@widgets/navigation-list-widget';

const Layout = ({ children }: { children: React.ReactNode }) => {
  useScrollToTop();

  return (
    <div className="bg-background text-text-primary grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr_auto]">
      <HeaderWidget slot={<NavigationListWidget />} />
      <main className="flex">{children}</main>
      <FooterWidget />
    </div>
  );
};

export default Layout;
