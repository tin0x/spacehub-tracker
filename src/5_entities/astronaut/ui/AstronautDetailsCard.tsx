import type { AstronautDetailsCardProps } from '@entities/astronaut/types.ts';
import { formatDate } from '@shared/lib/utils/formatDate.ts';
import Image from '@shared/ui/image/Image.tsx';
import InfoTable from '@shared/ui/info-table/InfoTable.tsx';
import React from 'react';

const AstronautDetailsCard: React.FC<AstronautDetailsCardProps> = ({ astronaut }) => {
  const { basicInfo, careerInfo } = astronaut;

  const astronautDescription = [
    { label: 'Status', value: basicInfo.status },
    { label: 'Age', value: basicInfo?.age ? basicInfo.age.toString() : 'unknown' },
    { label: 'Date Birth', value: formatDate(basicInfo.dateBirth) },
    { label: 'Date Death', value: basicInfo?.dateDeath ? formatDate(basicInfo.dateDeath) : 'N/A' },
    { label: 'Nationality', value: basicInfo.nationality },
    {
      label: 'Agency',
      value: careerInfo.agency?.name ?? 'unknown',
      link: careerInfo.agency ? `/agencies/${careerInfo.agency.id}` : undefined,
    },
    {
      label: 'First flight',
      value: careerInfo.firstFlight ? formatDate(careerInfo.firstFlight, true) : 'N/A',
    },
    {
      label: 'Last flight',
      value: careerInfo.lastFlight ? formatDate(careerInfo.lastFlight, true) : 'N/A',
    },
  ];

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-center justify-between gap-10 md:flex-row">
        <div className="relative aspect-square w-full md:flex-1">
          <Image
            type="astronaut"
            sizes="(max-width:768px) 100vw, 50vw"
            isRadius
            fill
            src={basicInfo.image.url}
            alt={basicInfo.image.alt}
          />
        </div>
        <div className="flex-1 text-justify text-xl">
          <p>{basicInfo.bio}</p>
        </div>
      </div>
      <InfoTable info={astronautDescription} />
    </div>
  );
};

export default AstronautDetailsCard;
