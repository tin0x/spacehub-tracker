import { z } from 'zod';

export const CurrentAgencyDTOSchema = z.object({
  name: z.string(),
  type: z.object({
    name: z.string(),
  }),
  country: z.array(
    z
      .object({
        name: z.string(),
      })
      .nullish(),
  ),
  description: z.string().nullish(),
  administrator: z.string().nullish(),
  launchers: z.string().nullish(),
  founding_year: z.number().nullish(),
  image: z
    .object({
      image_url: z.string().nullish(),
    })
    .nullish(),
  logo: z
    .object({
      name: z.string(),
      image_url: z.string().nullish(),
    })
    .nullish(),
  total_launch_count: z.number().nullish(),
  successful_launches: z.number().nullish(),
  failed_launches: z.number().nullish(),
  social_media_links: z.array(
    z.object({
      social_media_links: z.object({
        social_media: z.object({
          name: z.string(),
          logo: z.object({
            name: z.string(),
            thumbnail_url: z.string().nullish(),
          }),
          url: z.string().nullish(),
        }),
      }),
    }),
  ),
});

export type CurrentAgencyDTO = z.infer<typeof CurrentAgencyDTOSchema>;
