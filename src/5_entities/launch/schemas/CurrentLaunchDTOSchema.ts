import { z } from 'zod';

export const CurrentLaunchDTOSchema = z.object({
  name: z.string(),
  status: z.object({
    abbrev: z.string().nullish(),
    description: z.string().nullish(),
  }),
  image: z.object({
    image_url: z.string().nullish(),
  }),
  window_end: z.string(),
  window_start: z.string(),
  launch_service_provider: z.object({
    id: z.number(),
    name: z.string().nullish(),
    type: z.object({
      name: z.string().nullish(),
    }),
    country: z.array(
      z.object({
        name: z.string().nullish(),
      }),
    ),
    administrator: z.string().nullish(),
    logo: z.object({
      thumbnail_url: z.string().nullish(),
    }),
  }),
  rocket: z.object({
    configuration: z.object({
      name: z.string().nullish(),
    }),
  }),
  pad: z.object({
    name: z.string().nullish(),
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

export type CurrentLaunchDTO = z.infer<typeof CurrentLaunchDTOSchema>;
