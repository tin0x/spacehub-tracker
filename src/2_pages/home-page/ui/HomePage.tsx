import getUpcomingLaunch from '@entities/launch/api/getUpcomingLaunch.server';
import getArticlesPreviews from '@entities/news/api/getArticlesPreviews.server';
import Container from '@shared/ui/container/Container.tsx';
import { ArticleListWidget } from '@widgets/article-list-widget';
import { UpcomingLaunchWidget } from '@widgets/upcoming-launch-widget';

const initialArgs = {
  upcomingLaunch: {
    limit: '5',
    mode: 'detailed',
  },
  articleList: {
    limit: '5',
    ordering: '-published_at',
  },
};

const HomePage = async () => {
  const [rawUpcomingLaunch, rawArticlesPreviews] = await Promise.allSettled([
    getUpcomingLaunch(initialArgs.upcomingLaunch),
    getArticlesPreviews(initialArgs.articleList),
  ]);

  const upcomingLaunch =
    rawUpcomingLaunch.status === 'fulfilled'
      ? (rawUpcomingLaunch.value.find((launch) => Date.now() < launch.timer) ?? rawUpcomingLaunch.value[0])
      : undefined;

  const articlesPreviews = rawArticlesPreviews.status === 'fulfilled' ? rawArticlesPreviews.value : undefined;

  return (
    <Container className="flex flex-col gap-10 py-8 md:gap-20">
      <UpcomingLaunchWidget initialData={upcomingLaunch} />
      <ArticleListWidget pageKey="home" initialData={{ articlesPreviews }} />
    </Container>
  );
};

export default HomePage;
