import type { ArticleItemProps } from '@entities/news/types.ts';
import { formatDate } from '@shared/lib/utils/formatDate.ts';
import Image from '@shared/ui/image/Image.tsx';
import Link from 'next/link';
import React from 'react';

const ArticlePreviewItem: React.FC<ArticleItemProps> = ({ id, title, imageURL, description, published, updated }) => {
  const isUpdated = updated && new Date(updated).getTime() - new Date(published).getTime() > 60 * 1000;

  return (
    <Link
      className="group flex flex-col-reverse justify-between gap-5 rounded-lg border-b px-4 py-5 transition-colors last:border-none hover:bg-white/5 sm:flex-row"
      href={`/news/${id}`}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-text-primary mb-2 text-lg font-bold transition-transform duration-300 group-hover:translate-x-4">
          {title}
        </h3>
        <p className="text-text-secondary line-clamp-3">{description}</p>
        <div className="mt-5 flex flex-col gap-2 lg:flex-row lg:gap-8">
          <time>{`Published: ${formatDate(published, true)}`}</time>
          {isUpdated && <time>{`Updated: ${formatDate(updated, true)}`}</time>}
        </div>
      </div>
      <div className="rounded-custom-md h-30 w-full shrink-0 overflow-hidden sm:h-37.5 sm:w-60 md:w-75">
        <Image
          sizes="(max-width:640px) 80vw, 30vw"
          type="article"
          src={imageURL}
          alt={title}
          className="rounded-custom-md transition-transform duration-300 group-hover:scale-110"
        />
      </div>
    </Link>
  );
};

export default ArticlePreviewItem;
