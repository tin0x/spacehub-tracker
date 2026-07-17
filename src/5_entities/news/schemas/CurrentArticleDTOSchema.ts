import { z } from 'zod';

export const CurrentArticleDTOSchema = z.object({
  title: z.string(),
  authors: z.array(
    z.object({
      name: z.string(),
    }),
  ),
  url: z.string(),
  image_url: z.string().nullish(),
  news_site: z.string(),
  summary: z.string(),
  published_at: z.string(),
  updated_at: z.string().nullish(),
});

export type CurrentArticleDTO = z.infer<typeof CurrentArticleDTOSchema>;
