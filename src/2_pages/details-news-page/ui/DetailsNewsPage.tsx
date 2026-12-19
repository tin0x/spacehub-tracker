import getArticleById from '@entities/news/api/getArticleById.server';
import Container from '@shared/ui/container/Container.tsx';
import { DetailsArticleWidget } from '@widgets/details-article-widget';

const DetailsNewsPage = async ({ articleId }: { articleId: number }) => {
  const article = await getArticleById(articleId);

  return (
    <Container className="flex flex-col justify-center gap-20 py-8">
      <DetailsArticleWidget initialData={article} />
    </Container>
  );
};

export default DetailsNewsPage;
