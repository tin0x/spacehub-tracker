import { z } from 'zod';

export const AstronautDTOSchema = z.object({
  id: z.number(),
  name: z.string(),
  status: z.object({
    name: z.string(),
  }),
  agency: z
    .object({
      id: z.number(),
      name: z.string(),
      type: z.object({
        name: z.string(),
      }),
    })
    .nullish(),
  image: z
    .object({
      name: z.string(),
      image_url: z.string(),
    })
    .nullish(),
  age: z.union([z.string(), z.number()]).nullish(),
  date_of_birth: z.string().nullish(),
  date_of_death: z.string().nullish(),
  nationality: z.array(
    z.object({
      nationality_name: z.string().nullish(),
    }),
  ),
  bio: z.string().nullish(),
  last_flight: z.string().nullish(),
  first_flight: z.string().nullish(),
  social_media_links: z
    .array(
      z.object({
        social_media: z.object({
          name: z.string(),
          url: z.string(),
        }),
      }),
    )
    .nullish(),
  flights: z.array(
    z.object({
      mission: z.object({
        name: z.string(),
        description: z.string(),
      }),
    }),
  ),
});

export type AstronautDTO = z.infer<typeof AstronautDTOSchema>;
