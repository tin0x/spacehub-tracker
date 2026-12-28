import type { ArticlePreview, ArticlePreviewArgs } from '@entities/news/types';

export type ArticleListWidgetProps = {
  pageKey: 'home' | 'news';
  initialData: {
    articlesPreviews?: ArticlePreview[];
  };
  initialArgs?: ArticlePreviewArgs;
};

export type CustomTitlesKeys = ArticleListWidgetProps['pageKey'];
export type CustomTitleValues = string;
