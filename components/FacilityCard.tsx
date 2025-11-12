
import React from 'react';
import { Facility } from '../types';
import { capitalize, formatDistance, sportToEmoji } from '../utils/helpers';
import Icons from './Icons';

interface FacilityCardProps {
  facility: Facility;
  onClick: () => void;
  isHighlighted: boolean;
}

const FacilityCard: React.FC<FacilityCardProps> = ({ facility, onClick, isHighlighted }) => {
  const nextAvailable = facility.availability.find(a => a.slots.length > 0);

  return (
    <div
      onClick={onClick}
      className={`flex bg-white rounded-xl shadow-md overflow-hidden m-2 cursor-pointer transition-all duration-300 ${isHighlighted ? 'ring-4 ring-blue-500 scale-105' : 'hover:shadow-lg hover:scale-102'}`}
    >
      <div className="w-1/3">
        {facility.photos.length > 0 ? (
          <img className="h-full w-full object-cover" src={facility.photos[0].url} alt={facility.photos[0].alt} />
        ) : (
          <div className="h-full w-full bg-gray-200 flex items-center justify-center">
            <Icons name="Home" className="w-10 h-10 text-gray-400" />
          </div>
        )}
      </div>
      <div className="w-2/3 p-3 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-gray-800 text-base leading-tight truncate">{facility.name}</h3>
          <p className="text-gray-500 text-xs flex items-center mt-1">
            <Icons name="Location" className="w-3 h-3 mr-1" />
            {formatDistance(facility.distance_m)}
          </p>
          <div className="flex flex-wrap gap-1 mt-2">
            {facility.sports.slice(0, 3).map(sport => (
              <span key={sport} className="text-xs bg-gray-100 px-2 py-1 rounded-full">{sportToEmoji[sport]} {capitalize(sport)}</span>
            ))}
            {facility.sports.length > 3 && <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">+{facility.sports.length - 3}</span>}
          </div>
        </div>
        <div className="text-right text-xs mt-2">
            {nextAvailable ? (
                <p className="text-green-600 font-semibold flex items-center justify-end">
                    <Icons name="Calendar" className="w-3 h-3 mr-1" /> Next available: Today
                </p>
            ) : (
                <p className="text-red-500 font-semibold">Fully booked</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default FacilityCard;
