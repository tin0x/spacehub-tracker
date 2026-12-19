import { ArticleDetailsCard } from '@entities/news';
import type { CurrentArticle } from '@entities/news/types';
import Heading from '@shared/ui/heading/Heading.tsx';

const DetailsArticleWidget = ({ initialData: data }: { initialData: CurrentArticle }) => {
  return (
    <section>
      <Heading className="mb-10 items-start" title={data.title} />
      <ArticleDetailsCard
        author={data.author}
        published={data.published}
        updated={data.updated}
        imageUrl={data.imageUrl}
        imageAlt={data.title}
        description={data.description}
        websiteName={data.website.name}
        websiteUrl={data.website.url}
      />
    </section>
  );
};

export default DetailsArticleWidget;
