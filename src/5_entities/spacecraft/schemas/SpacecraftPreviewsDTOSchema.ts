import { z } from 'zod';

const SpacecraftPreviewDTOSchema = z.object({
  id: z.number(),
  name: z.string(),
  image: z
    .object({
      name: z.string(),
      thumbnail_url: z.string().nullish(),
    })
    .nullish(),
  spacecraft_config: z.object({
    agency: z.object({ name: z.string() }),
  }),
});

export const SpacecraftPreviewsDTOSchema = z.object({
  count: z.number(),
  results: z.array(SpacecraftPreviewDTOSchema),
});

export type SpacecraftPreviewDTO = z.infer<typeof SpacecraftPreviewDTOSchema>;
