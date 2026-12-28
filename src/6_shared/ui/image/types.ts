import type { ImageProps as NextImageProps } from 'next/image';
import React from 'react';

export type ImageProps = Omit<NextImageProps, 'src'> & {
  className?: string;
  type: 'article' | 'video' | 'astronaut' | 'launch' | 'spacecraft' | 'agency';
  src?: NextImageProps['src'];
  alt?: string;
  sizes: NextImageProps['sizes'];
  isRadius?: boolean;
} & React.ImgHTMLAttributes<HTMLImageElement>;
