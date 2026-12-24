export type AgencyPreviewArgs = {
  limit: number;
  offset: number;
  ordering: string;
  typeId: number;
  search?: string;
  mode?: string;
};

export type AgencyPreview = {
  id: number;
  name: string;
  country: string;
  logo: {
    name: string;
    url: string;
  };
};

export type AgencyPreviews = {
  count: number;
  results: AgencyPreview[];
};

export type CurrentAgencyArgs = {
  agencyId: number;
};

export type CurrentAgency = {
  name: string;
  type: string;
  country: string;
  description: string;
  admin: string;
  launchers: string;
  foundingYear: string;
  image: string;
  logo: {
    name: string;
    url: string;
  };
  totalLaunchCount: number;
  successfulLaunches: number;
  failedLaunches: number;
};

// UI

export type AgencyPreviewItemProps = {
  id: number;
  name: string;
  country: string;
  imageUrl: string;
  imageAlt: string;
};

export type AgencyPreviewListProps = {
  agencies: AgencyPreview[];
};

export type AgencyDetailsCardProps = {
  agency: CurrentAgency;
};
