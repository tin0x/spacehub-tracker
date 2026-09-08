import type { AstronautDTO } from '@entities/astronaut/schemas/AstronautDTOSchema.ts';
import type { Astronaut } from '@entities/astronaut/types.ts';

export const mapAstronaut = (dto: AstronautDTO): Astronaut => ({
  basicInfo: {
    name: dto.name,
    status: dto.status.name,
    age: dto.age ?? 'unknown',
    bio: dto.bio ?? 'unknown',
    nationality: dto.nationality[0]?.nationality_name ?? 'unknown',
    dateBirth: dto.date_of_birth ?? undefined,
    dateDeath: dto.date_of_death ?? undefined,
    image: {
      alt: dto.image?.name ?? dto.name,
      url: dto.image?.image_url ?? '',
    },
  },
  careerInfo: {
    lastFlight: dto.last_flight ?? undefined,
    firstFlight: dto.first_flight ?? undefined,
    agency: dto.agency
      ? {
          id: dto.agency.id,
          name: dto.agency.name,
          type: dto.agency.type.name,
        }
      : undefined,
  },
});
