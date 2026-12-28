import type { AstronautPreviewItemProps } from '@entities/astronaut/types.ts';
import Image from '@shared/ui/image/Image.tsx';
import Link from 'next/link';
import React from 'react';

const AstronautPreviewItem: React.FC<AstronautPreviewItemProps> = ({ id, imageUrl, imageAlt, name, agency }) => {
  return (
    <Link
      className="group flex flex-col gap-4 rounded-lg p-4 transition-colors duration-200 ease-in-out hover:bg-white/5"
      href={`/astronauts/${id}`}
    >
      <div className="rounded-custom-md h-70 overflow-hidden">
        <Image
          src={imageUrl}
          alt={imageAlt}
          sizes="(max-width:640px) 50vw, 30vw"
          type="astronaut"
          className="rounded-custom-md h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-text-primary text-lg font-bold">{name}</span>
        <span className="text-text-secondary">{agency}</span>
      </div>
    </Link>
  );
};

export default AstronautPreviewItem;
