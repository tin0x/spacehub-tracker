import React from 'react';
import { Outlet } from 'react-router-dom';
import HeaderWidget from '@widgets/header-widget/ui/HeaderWidget.tsx';
import FooterWidget from '@widgets/footer-widget/ui/FooterWidget.tsx';
import NavigationListWidget from '@widgets/navigation-list-widget/ui/NavigationListWidget.tsx';

const Layout: React.FC = () => {
  return (
    <div className="bg-background text-text-primary grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr_auto]">
      <HeaderWidget slot={<NavigationListWidget />} />
      <main className="flex">
        <Outlet />
      </main>
      <FooterWidget />
    </div>
  );
};

export default Layout;
