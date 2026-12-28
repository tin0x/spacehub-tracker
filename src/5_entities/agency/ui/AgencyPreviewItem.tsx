import type { AgencyPreviewItemProps } from '@entities/agency/types.ts';
import Image from '@shared/ui/image/Image.tsx';
import Link from 'next/link';
import React from 'react';

const AgencyPreviewItem: React.FC<AgencyPreviewItemProps> = ({ id, name, country, imageUrl, imageAlt }) => {
  return (
    <Link
      className="group flex flex-col gap-4 rounded-lg p-4 transition-colors duration-200 ease-in-out hover:bg-white/5"
      href={`/agencies/${id}`}
    >
      <div className="rounded-custom-md h-70 overflow-hidden">
        <Image
          src={imageUrl}
          alt={imageAlt}
          sizes='(max-width:640px) 50vw, 30vw'
          type="agency"
          className="rounded-custom-md h-full w-full object-contain object-top transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-text-primary text-lg font-bold">{name}</span>
        <span className="text-text-secondary">{country}</span>
      </div>
    </Link>
  );
};

export default AgencyPreviewItem;
