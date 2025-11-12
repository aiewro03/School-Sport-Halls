
import React, { useState } from 'react';
import { Facility, View } from '../types';
import Icons from './Icons';
import Availability from './Availability';
import { capitalize, formatDistance, sportToEmoji, amenityToIcon, surfaceToIcon } from '../utils/helpers';

interface FacilityDetailsProps {
  facility: Facility;
  setView: (view: View) => void;
}

const FacilityDetails: React.FC<FacilityDetailsProps> = ({ facility, setView }) => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  
  const handleSlotSelect = (date: string, slot: string) => {
    if (selectedDate === date && selectedSlot === slot) {
        setSelectedDate(null);
        setSelectedSlot(null);
    } else {
        setSelectedDate(date);
        setSelectedSlot(slot);
    }
  };

  const FeatureChip: React.FC<{icon: string, label: string}> = ({icon, label}) => (
      <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 text-sm text-gray-700">
          <Icons name={icon} className="w-5 h-5 mr-2 text-gray-500" />
          <span className="font-medium">{label}</span>
      </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="relative">
         {/* Back Button */}
        <button onClick={() => setView({ name: 'home' })} className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md hover:bg-white transition">
            <Icons name="ChevronLeft" className="w-6 h-6 text-gray-800" />
        </button>

        {/* Photo Carousel */}
        <div className="h-64 bg-gray-200">
          {facility.photos.length > 0 ? (
            <img src={facility.photos[0].url} alt={facility.photos[0].alt} className="w-full h-full object-cover"/>
          ) : (
             <div className="w-full h-full flex items-center justify-center">
                 <Icons name="Home" className="w-16 h-16 text-gray-400" />
             </div>
          )}
        </div>
      </div>
      <div className="p-4 space-y-6 pb-24">
        {/* Header */}
        <div>
            <h1 className="text-3xl font-bold text-gray-900">{facility.name}</h1>
            <p className="text-gray-700 mt-2">{facility.description}</p>
            <p className="text-gray-600 mt-1">{facility.location.address}</p>
            <p className="text-gray-500 text-sm">{formatDistance(facility.distance_m)} away</p>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2">
            {facility.sports.map(sport => <FeatureChip key={sport} icon="Home" label={`${sportToEmoji[sport]} ${capitalize(sport)}`} />)}
            <FeatureChip icon={surfaceToIcon[facility.surface]} label={capitalize(facility.surface) + ' Surface'} />
            {facility.amenities.map(amenity => <FeatureChip key={amenity} icon={amenityToIcon[amenity]} label={capitalize(amenity)} />)}
        </div>
        
        {/* Availability */}
        <Availability 
            availability={facility.availability}
            onSlotSelect={handleSlotSelect}
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
        />

        {/* Info Blocks */}
        <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg">
                <h3 className="font-bold text-gray-800">Details</h3>
                <div className="mt-2 text-gray-700 space-y-1 text-sm">
                    <p><strong>Dimensions:</strong> {facility.dimensions.length}m x {facility.dimensions.width}m {facility.dimensions.height && `x ${facility.dimensions.height}m`}</p>
                    {facility.rules.length > 0 && <p><strong>Rules:</strong> {facility.rules.join(', ')}</p>}
                </div>
            </div>
            {facility.pricing.type === 'paid' && (
                <div className="bg-white p-4 rounded-lg">
                    <h3 className="font-bold text-gray-800">Pricing</h3>
                    <p className="text-2xl font-bold text-blue-600 mt-1">{facility.pricing.hourly} {facility.pricing.currency} <span className="text-base font-normal text-gray-500">/ hour</span></p>
                </div>
            )}
            <div className="bg-white p-4 rounded-lg">
                <h3 className="font-bold text-gray-800">Contact Manager</h3>
                <p className="text-gray-700 mt-1">{facility.contact.name}, {facility.contact.role}</p>
                <div className="flex space-x-2 mt-2">
                    <a href={`tel:${facility.contact.phone}`} className="flex-1 text-center bg-green-500 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center hover:bg-green-600 transition">
                        <Icons name="Phone" className="w-4 h-4 mr-2"/> Call
                    </a>
                    <a href={`mailto:${facility.contact.email}`} className="flex-1 text-center bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center hover:bg-blue-600 transition">
                        <Icons name="Mail" className="w-4 h-4 mr-2"/> Email
                    </a>
                </div>
            </div>
        </div>
      </div>

      {/* Sticky Booking Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-sm border-t border-gray-200">
        <button
          onClick={() => setView({ name: 'booking', facilityId: facility.id, selectedSlot, selectedDate })}
          className="w-full bg-blue-600 text-white font-bold py-4 px-4 rounded-xl shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition transform hover:scale-102"
        >
          {selectedSlot ? `Request to book ${selectedSlot}` : 'Request Booking'}
        </button>
      </div>
    </div>
  );
};

export default FacilityDetails;
