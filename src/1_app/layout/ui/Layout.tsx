import React from 'react';
import { Outlet } from 'react-router-dom';
import { FooterWidget } from '@widgets/footer-widget';
import { HeaderWidget } from '@widgets/header-widget';
import { NavigationListWidget } from '@widgets/navigation-list-widget';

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
