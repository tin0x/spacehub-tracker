import type { ArticlePreview } from '@entities/news/types';

export type ArticleListWidgetProps = {
  pageKey: 'home' | 'news';
  initialData: {
    articlesPreviews?: ArticlePreview[];
  };
};

export type CustomTitlesKeys = ArticleListWidgetProps['pageKey'];
export type CustomTitleValues = string;
