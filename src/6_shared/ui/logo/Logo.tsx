import React from 'react';
import LogoIcon from '@shared/assets/icons/logo.svg?react';
import type { LogoProps } from '@shared/ui/logo/types.ts';
import Link from 'next/link';

const Logo: React.FC<LogoProps> = ({ pathTo }) => {
  return (
    <Link className="flex items-center gap-x-4.5" href={pathTo}>
      <LogoIcon className="h-7 w-7" />
      <span className="text-text-primary text- text-2xl font-bold">SpaceHub</span>
    </Link>
  );
};

export default Logo;
