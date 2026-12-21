export type ArticlePreviewArgs = {
  limit: string;
  ordering: string;
  offset?: number;
  search?: string;
};

export type ArticleFilteredPreviewArgs = {
  limit: number;
  offset: number;
  ordering: string;
  search?: string;
};

export type ArticlePreview = {
  id: number;
  title: string;
  imageURL: string;
  description: string;
  published: string;
  updated?: string;
};

export type ArticlePreviews = {
  count: number;
  results: ArticlePreview[];
};

export type CurrentArticleArgs = {
  articleId: number;
};

export type CurrentArticle = {
  title: string;
  author: string;
  imageUrl: string;
  description: string;
  published: string;
  updated?: string;
  website: {
    name: string;
    url: string;
  };
};

// Ui

export type ArticleItemProps = Omit<ArticlePreview, 'website'>;

export type ArticleListProps = {
  articles: ArticlePreview[] | ArticlePreviews;
};

export type ArticleDetailsCardProps = {
  imageUrl: string;
  imageAlt: string;
  websiteName: string;
  websiteUrl: string;
} & Omit<CurrentArticle, 'id' | 'website' | 'title'>;

export type MissionInformationTableProps = {
  mission?: {
    description: string;
    type: string;
    rocket: string;
    launchWindow: string;
  };
};
