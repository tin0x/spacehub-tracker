import { z } from 'zod';

export const AgencyPreviewDTOSchema = z.object({
  id: z.number(),
  name: z.string(),
  country: z
    .array(
      z.object({
        alpha_3_code: z.string(),
      }),
    )
    .nullish(),
  logo: z
    .object({
      name: z.string(),
      thumbnail_url: z.string(),
    })
    .nullish(),
});

export const AgencyPreviewsDTOSchema = z.object({
  count: z.number(),
  results: z.array(AgencyPreviewDTOSchema),
});

export type AgencyPreviewDTO = z.infer<typeof AgencyPreviewDTOSchema>;
