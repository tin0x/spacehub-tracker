import { z } from 'zod';

const LaunchPreviewDTOSchema = z.object({
  id: z.string(),
  name: z.string(),
  status: z.object({
    abbrev: z.string(),
  }),
  image: z
    .object({
      thumbnail_url: z.string(),
    })
    .nullish(),
});

export const LaunchPreviewsDTOSchema = z.object({
  count: z.number(),
  results: z.array(LaunchPreviewDTOSchema),
});

export type LaunchPreviewDTO = z.infer<typeof LaunchPreviewDTOSchema>;
