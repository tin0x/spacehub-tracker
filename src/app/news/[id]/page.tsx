import getArticleById from '@entities/news/api/getArticleById.server';
import { DetailsNewsPage } from '@pages/details-news-page';
import type { Metadata } from 'next';

export const generateMetadata = async ({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> => {
  const { id } = await params;
  const article = await getArticleById(Number(id));

  return {
    title: article.title,
    description: article.description,
  };
};

const NewsId = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  return <DetailsNewsPage articleId={Number(id)} />;
};

export default NewsId;
