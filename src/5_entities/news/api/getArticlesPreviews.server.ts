import { mapArticlePreview } from '@entities/news/mappers/mapArticlePreview';
import { ArticlePreviewsDTOSchema } from '@entities/news/schemas/ArticlePreviewsDTOSchema';
import type { ArticlePreviewArgs } from '@entities/news/types';
import { newsApiUrls } from '@shared/constants/api';
import 'server-only';

const getArticlesPreviews = async (args: ArticlePreviewArgs) => {
  const params = new URLSearchParams({
    limit: args.limit,
    ordering: args.ordering,
    
  });

  const response = await fetch(`${newsApiUrls.BASE}/articles?${params.toString()}`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) throw new Error('Failed to fetch the list of articles');
  const parsedArticles: unknown = await response.json();
  const dto = ArticlePreviewsDTOSchema.parse(parsedArticles);
  return dto.results.map(mapArticlePreview);
};

export default getArticlesPreviews;
