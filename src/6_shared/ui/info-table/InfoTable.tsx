import React from 'react';
import type { InfoTableProps } from '@shared/ui/info-table/types.ts';
import { Link } from 'react-router-dom';

const InfoTable: React.FC<InfoTableProps> = ({ info }) => {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {info?.map((item) => (
        <li key={item.label} className="flex flex-col gap-1 border-t border-t-white py-2 text-lg sm:py-5">
          <span className="text-text-secondary">{item.label}</span>
          {item.link ? (
            <Link className="border-b font-bold sm:w-max" to={item.link}>
              {item.value}
            </Link>
          ) : (
            <p className="text-text-primary">{item.value}</p>
          )}
        </li>
      ))}
    </ul>
  );
};

export default InfoTable;
