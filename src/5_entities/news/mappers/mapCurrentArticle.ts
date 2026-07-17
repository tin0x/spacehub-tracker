import type { CurrentArticle } from '@entities/news/types.ts';
import type { CurrentArticleDTO } from '@entities/news/schemas/CurrentArticleDTOSchema.ts';

export const mapCurrentArticle = (dto: CurrentArticleDTO): CurrentArticle => ({
  title: dto.title,
  author: dto.authors?.[0]?.name ?? 'unknown',
  website: {
    name: dto.news_site ?? 'unknown',
    url: dto.url,
  },
  imageUrl: dto?.image_url ?? '',
  description: dto.summary ?? 'unknown',
  published: dto.published_at,
  updated: dto.updated_at ?? undefined,
});
