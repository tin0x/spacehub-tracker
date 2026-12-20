import getArticleById from '@entities/news/api/getArticleById.server';
import { DetailsNewsPage } from '@pages/details-news-page';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { id } = await params;
  const article = await getArticleById(Number(id));

  return {
    title: article.title,
    description: article.description,
  };
};

const CurrentArticle = async ({ params }: Props) => {
  const { id } = await params;

  return <DetailsNewsPage articleId={Number(id)} />;
};

export default CurrentArticle;
