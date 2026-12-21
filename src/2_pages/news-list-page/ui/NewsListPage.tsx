import getArticlesPreviews from '@entities/news/api/getArticlesPreviews.server';
import Container from '@shared/ui/container/Container.tsx';
import { ArticleListWidget } from '@widgets/article-list-widget';
import { ContentFilterWidget } from '@widgets/content-filter-widget';

const initialArgs = {
  limit: '10',
  ordering: '-published_at',
  offset: 0,
};

const NewsListPage = async () => {
  const news = await getArticlesPreviews(initialArgs);

  return (
    <Container className="flex flex-col gap-20 py-8">
      <ContentFilterWidget pageKey="news" />
      <ArticleListWidget pageKey="news" initialData={{ articlesPreviews: news }} initialArgs={initialArgs} />
    </Container>
  );
};

export default NewsListPage;
