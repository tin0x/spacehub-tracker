export type SpacecraftPreviewArgs = {
  limit: number;
  offset: number;
  status: number;
  ordering: string;
  search?: string;
  is_placeholder?: boolean;
  mode?: string;
};

export type SpacecraftPreviews = {
  count: number;
  results: SpacecraftPreview[];
};

export type SpacecraftPreview = {
  id: number;
  name: string;
  agency: string;
  image: {
    name: string;
    url: string;
  };
};

export type CurrentSpacecraftArgs = {
  spacecraftId: string;
};

export type CurrentSpacecraft = {
  basicInfo: {
    name: string;
    flightsCount: number;
    missionEndsCount: number;
    status: string;
    description: string;
    inUse: string;
    image: {
      name: string;
      url: string;
    };
  };
  config: {
    name: string;
    type: string;
    agency?: {
      id?: number;
      name: string;
    };
    capability: string;
    crewCapacity: number;
    maidenFlight: string;
    totalLaunchCount: number;
    successfulLaunchCount: number;
    failedLaunchCount: number;
  };
};

// UI

export type SpacecraftPreviewItemProps = {
  imageUrl: string;
  imageAlt: string;
} & Omit<SpacecraftPreview, 'image'>;

export type SpacecraftPreviewListProps = {
  spacecrafts: SpacecraftPreview[];
};

export type SpacecraftDetailsCardProps = {
  spacecraft: CurrentSpacecraft;
};
