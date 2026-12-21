type TypesOrdering = '-time_in_space' | 'time_in_space' | '-flights_count' | 'flights_count';

export type AstronautPreviewArgs = {
  limit: number;
  offset: number;
  ordering: TypesOrdering;
  statusIds: number;
  search?: string;
  mode?: string;
};

export type AstronautPreview = {
  id: number;
  name: string;
  image: {
    alt: string;
    url: string;
  };
  agency: {
    shortName: string;
  };
};

export type AstronautPreviews = {
  count: number;
  results: AstronautPreview[];
};

export type AstronautArgs = {
  astronautId: number;
};

export type Astronaut = {
  basicInfo: {
    name: string;
    status: string;
    age: number | string;
    bio: string;
    nationality: string;
    dateBirth?: string;
    dateDeath?: string;
    image: {
      alt: string;
      url: string;
    };
  };

  careerInfo: {
    lastFlight?: string;
    firstFlight?: string;

    agency?: {
      id: number;
      name: string;
      type: string;
    };
  };
};

// UI

export type AstronautPreviewItemProps = {
  id: number;
  imageUrl: string;
  imageAlt: string;
  name: string;
  agency: string;
};

export type AstronautPreviewListProps = {
  astronauts: AstronautPreview[];
};

export type AstronautDetailsCardProps = {
  astronaut: Astronaut;
};
