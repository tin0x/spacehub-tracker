import React from 'react';
import { navigationData } from '@widgets/navigation-list-widget/model/constants.ts';
import { NavLink } from 'react-router-dom';
import { cn } from '@shared/lib/utils/cn.ts';

const NavigationListWidget: React.FC = () => {
  return (
    <nav className="w-full">
      <ul className="flex h-dvh w-full flex-col items-start lg:h-auto lg:flex-row lg:items-center">
        {navigationData.map((item) => (
          <li className="w-full lg:w-auto" key={item.title}>
            <NavLink
              className={({ isActive }) =>
                cn(
                  'hover:text-text-secondary block w-full border-b-2 border-transparent py-6 text-lg lg:px-5 lg:py-2',
                  {
                    'border-text-secondary font-bold': isActive,
                  },
                )
              }
              to={item.link}
            >
              {item.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavigationListWidget;
