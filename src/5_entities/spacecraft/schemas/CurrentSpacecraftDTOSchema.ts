import { z } from 'zod';

export const CurrentSpacecraftDTOSchema = z.object({
  id: z.number(),
  name: z.string(),
  image: z
    .object({
      name: z.string().nullish(),
      image_url: z.string().nullish(),
    })
    .nullish(),
  spacecraft_config: z
    .object({
      name: z.string().nullish(),
      type: z
        .object({
          name: z.string(),
        })
        .nullish(),
      agency: z
        .object({
          id: z.number(),
          name: z.string(),
        })
        .nullish(),
      capability: z.string().nullish(),
      crew_capacity: z.number().nullish(),
      maiden_flight: z.string().nullish(),
      total_launch_count: z.number().nullish(),
      successful_launches: z.number().nullish(),
      failed_launches: z.number().nullish(),
    })
    .nullish(),
  flights_count: z.number().nullish(),
  mission_ends_count: z.number().nullish(),
  status: z
    .object({
      name: z.string(),
    })
    .nullish(),
  description: z.string().nullish(),
  in_use: z.boolean().nullish(),
});

export type CurrentSpacecraftDTO = z.infer<typeof CurrentSpacecraftDTOSchema>;
