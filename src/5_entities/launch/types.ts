export type LaunchPreviewArgs = {
  offset: number;
  ordering: string;
  status: number;
  search?: string;
};

export type LaunchPreview = {
  id: string;
  name: string;
  status: string;
  image: string;
};

export type LaunchesPreview = {
  count: number;
  launches: LaunchPreview[];
};

export type CurrentLaunchArgs = {
  launchId: string;
};

export type CurrentLaunch = {
  launchInfo: {
    name: string;
    rocket: string;
    pad: string;
    image: string;
    status: {
      name: string;
      description: string;
    };
  };
  provider: {
    id: number;
    name: string;
    type: string;
    country: string;
    admin: string;
    logo: string;
  };
  video: {
    title: string;
    domain: string;
    image: string;
    url: string;
    videoId: string | null;
    type: string;
  } | null;
};

export type UpcomingLaunchArgs = {
  limit: string;
  mode: string;
};

export type UpcomingLaunch = {
  video: {
    title: string;
    domain: string;
    image: string;
    url: string;
    videoId: string | null;
    type: string;
  } | null;
  fallback: {
    name: string;
    url: string;
  };
  heading: {
    name: string;
    description: string;
  };
  timer: number;
  mission: {
    description: string;
    type: string;
    rocket: string;
    launchWindow: string;
  };
};

// UI

export type LaunchPreviewItemProps = {
  launchId: string;
  image: string;
  name: string;
  status: string;
};

export type LaunchPreviewListProps = {
  launches: LaunchPreview[];
};

export type LaunchDetailsCardProps = {
  launch?: CurrentLaunch;
};
