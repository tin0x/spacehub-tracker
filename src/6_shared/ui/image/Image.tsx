'use client';

import { cn } from '@shared/lib/utils/cn.ts';
import { stubs } from '@shared/ui/image/constants.ts';
import type { ImageProps } from '@shared/ui/image/types.ts';
import NextImage from 'next/image';
import React, { useState } from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const Image: React.FC<ImageProps> = ({ className, type, sizes, src, alt, isRadius, ...rest }) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(!!src);
  const currentImage = hasError || !src ? stubs[type] : src;

  return (
    <div className="relative h-full w-full">
      {isLoading && (
        <div className="absolute inset-0 z-10">
          <SkeletonTheme baseColor="var(--skeleton-base)" highlightColor="var(--skeleton-highlight)">
            <Skeleton className={cn('aspect-square w-full', { 'aspect-video': type === 'video' })} />
          </SkeletonTheme>
        </div>
      )}
      <NextImage
        className={cn('object-cover', { 'rounded-custom-md': isRadius }, className)}
        fill
        alt={alt}
        sizes={sizes}
        src={currentImage}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          if (currentImage !== stubs[type]) {
            setHasError(true);
            setIsLoading(false);
          }
        }}
        {...rest}
      />
    </div>
  );
};

export default Image;
