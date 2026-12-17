import React from 'react';
import type { ImageProps as NextImageProps } from 'next/image'

export type ImageProps = Omit<NextImageProps, 'src'> & {
  className?: string;
  type: 'article' | 'video' | 'astronaut' | 'launch' | 'spacecraft' | 'agency';
  src?: NextImageProps['src'];
  alt?: string;
  isRadius?: boolean;
} & React.ImgHTMLAttributes<HTMLImageElement>;
