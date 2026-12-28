import { mapCurrentArticle } from '@entities/news/mappers/mapCurrentArticle';
import { CurrentArticleDTOSchema } from '@entities/news/schemas/CurrentArticleDTOSchema';
import { newsApiUrls } from '@shared/constants/api';
import { cache } from 'react';
import 'server-only';

const getArticleById = cache(async (articleId: number) => {
  const response = await fetch(`${newsApiUrls.BASE}/articles/${articleId}`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch the article');
  }

  const rawArticle = await response.json();
  const dto = CurrentArticleDTOSchema.parse(rawArticle);

  return mapCurrentArticle(dto);
});

export default getArticleById;
