import type { ArticlePreview } from '@entities/news/types.ts';
import type { ArticlePreviewDTO } from '@entities/news/schemas/ArticlePreviewsDTOSchema.ts';

export const mapArticlePreview = (dto: ArticlePreviewDTO): ArticlePreview => ({
  id: dto.id,
  title: dto.title,
  imageURL: dto?.image_url ?? '',
  description: dto.summary,
  published: dto.published_at,
  updated: dto.updated_at ?? undefined,
});
