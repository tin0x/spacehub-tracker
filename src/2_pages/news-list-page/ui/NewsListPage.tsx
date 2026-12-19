import Container from '@shared/ui/container/Container.tsx';
import { ArticleListWidget } from '@widgets/article-list-widget';
import { ContentFilterWidget } from '@widgets/content-filter-widget';
import React from 'react';

const NewsListPage: React.FC = () => {
  return (
    <Container className="flex flex-col gap-20 py-8">
      <ContentFilterWidget pageKey="news" />
      <ArticleListWidget pageKey="news" />
    </Container>
  );
};

export default NewsListPage;
