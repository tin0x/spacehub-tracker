import type { LaunchDetailsCardProps } from '@entities/launch/types.ts';
import RocketIcon from '@shared/assets/icons/rocket.svg';
import StationIcon from '@shared/assets/icons/space-station.svg';
import { cn } from '@shared/lib/utils/cn.ts';
import Image from '@shared/ui/image/Image.tsx';
import VideoPlayer from '@shared/ui/video-player/VideoPlayer.tsx';
import Link from 'next/link';
import React from 'react';

const LaunchDetailsCard: React.FC<LaunchDetailsCardProps> = ({ launch }) => {
  if (!launch) return;

  const { video, launchInfo, provider } = launch;

  const currentStatus = launch.launchInfo.status.name;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5">
      <div className="aspect-video w-full shrink-0 overflow-hidden">
        <VideoPlayer video={video} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
        <div className="relative">
          <div className="pointer-events-none absolute top-0 right-0 flex items-center gap-1 rounded-md bg-black/70 px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
            <span
              className={cn('mr-1.5 inline-block h-4 w-4 animate-pulse rounded-full', {
                'bg-blue-500': currentStatus === 'Go',
                'bg-yellow-500': currentStatus === 'TBD',
                'bg-green-500': currentStatus === 'Success',
                'bg-red-500': currentStatus === 'Failure',
              })}
            />
            <span className="text-base">{launchInfo.status.name}</span>
          </div>
          <h3 className="text-text-primary mb-2 truncate pr-18 text-xl font-bold text-wrap sm:text-2xl">
            {launchInfo.name}
          </h3>

          <div className="text-text-secondary space-y-1.5">
            <p className="flex items-center gap-2">
              <RocketIcon className="h-5 w-5 shrink-0 sm:h-7 sm:w-7" />
              Rocket: <strong className="text-text-primary">{launchInfo.rocket}</strong>
            </p>
            <p className="flex items-center gap-2 truncate">
              <StationIcon className="h-5 w-5 shrink-0 sm:h-5 sm:w-5" />
              Pad: <strong className="text-text-primary">{launchInfo.pad}</strong>
            </p>
            <p className="text-text-secondary mt-2 line-clamp-2 italic">{launchInfo.status.description}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-white/5 pt-4 sm:flex-row">
          <Link
            className="w-full rounded-lg p-2 transition-colors duration-200 ease-in-out hover:bg-white/5 sm:w-auto"
            href={`/agencies/${provider.id}`}
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="h-10 w-10">
                <Image
                  className="object-contain"
                  type="agency"
                  sizes="(max-width:1300px) 90vw, 50vw"
                  src={provider.logo}
                  alt={provider.name}
                />
              </div>
              <div className="min-w-0">
                <p className="text-text-primary truncate font-semibold">{provider.name}</p>
                <p className="text-text-secondary">
                  {provider.type} • {provider.country}
                </p>
              </div>
            </div>
          </Link>
          <span className="text-text-secondary w-full rounded bg-white/10 px-2 py-0.5 font-medium sm:w-auto">
            {provider.admin}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LaunchDetailsCard;
