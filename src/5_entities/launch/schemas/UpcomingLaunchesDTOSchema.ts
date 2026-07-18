import { z } from 'zod';

const UpcomingLaunchDTOSchema = z.object({
  name: z.string(),
  window_start: z.string().nullish(),
  window_end: z.string().nullish(),
  image: z.object({
    name: z.string().nullish(),
    image_url: z.string().nullish(),
  }),
  rocket: z.object({
    configuration: z.object({
      name: z.string().nullish(),
    }),
  }),
  mission: z.object({
    type: z.string().nullish(),
    description: z.string().nullish(),
  }),
  vid_urls: z
    .array(
      z.object({
        title: z.string(),
        source: z.string(),
        feature_image: z.string(),
        url: z.string(),
        type: z.object({
          name: z.string(),
        }),
      }),
    )
    .nullish(),
});

export const UpcomingLaunchesDTOSchema = z.object({
  count: z.number(),
  results: z.array(UpcomingLaunchDTOSchema),
});

export type UpcomingLaunchDTO = z.infer<typeof UpcomingLaunchDTOSchema>;
