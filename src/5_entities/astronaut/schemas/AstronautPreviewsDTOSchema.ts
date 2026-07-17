import { z } from 'zod';

export const AstronautPreviewDTOSchema = z.object({
  id: z.number(),
  name: z.string(),
  image: z
    .object({
      name: z.string(),
      thumbnail_url: z.string().nullish(),
    })
    .nullish(),
  agency: z
    .object({
      abbrev: z.string().nullish(),
    })
    .nullish(),
});

export const AstronautPreviewsDTOSchema = z.object({
  count: z.number(),
  results: z.array(AstronautPreviewDTOSchema),
});

export type AstronautPreviewDTO = z.infer<typeof AstronautPreviewDTOSchema>;
