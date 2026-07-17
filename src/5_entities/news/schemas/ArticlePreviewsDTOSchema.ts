import { z } from 'zod';

const ArticlePreviewDTOSchema = z.object({
  id: z.number(),
  title: z.string(),
  image_url: z.string().nullish(),
  summary: z.string(),
  published_at: z.string(),
  updated_at: z.string().nullish(),
});

export const ArticlePreviewsDTOSchema = z.object({
  count: z.number(),
  results: z.array(ArticlePreviewDTOSchema),
});

export type ArticlePreviewDTO = z.infer<typeof ArticlePreviewDTOSchema>;
