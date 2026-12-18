'use client';

import { cn } from '@shared/lib/utils/cn.ts';
import { navigationData } from '@widgets/navigation-list-widget/model/constants.ts';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NavigationListWidget: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav className="w-full">
      <ul className="flex h-dvh w-full flex-col items-start lg:h-auto lg:flex-row lg:items-center">
        {navigationData.map((item) => {
          const isActive = pathname === item.link.split('?')[0];

          return (
            <li key={item.link}>
              <Link
                href={item.link}
                className={cn(
                  'hover:text-text-secondary block w-full border-b-2 border-transparent py-6 text-lg lg:px-5 lg:py-2',
                  {
                    'border-text-secondary font-bold': isActive,
                  },
                )}
              >
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavigationListWidget;
