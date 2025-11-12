
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Facility, Sport, View } from '../types';
import MapView from './MapView';
import FacilityCard from './FacilityCard';
import { getDistance } from '../utils/geo';
import { capitalize, sportToEmoji } from '../utils/helpers';
import { useDebounce } from '../hooks/useDebounce';
import Icons from './Icons';

// Default to Warsaw city center
const DEFAULT_LOCATION: { lat: number; lng: number } = { lat: 52.2297, lng: 21.0122 };

interface HomeProps {
  facilities: Facility[];
  setView: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ facilities: allFacilities, setView }) => {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [visibleFacilities, setVisibleFacilities] = useState<Facility[]>([]);
  const [mapBounds, setMapBounds] = useState<any | null>(null);
  const debouncedBounds = useDebounce(mapBounds, 400);
  const [highlightedFacilityId, setHighlightedFacilityId] = useState<string | null>(null);
  const facilityListRef = useRef<HTMLDivElement>(null);
  const facilityRefs = useRef<{[key: string]: HTMLDivElement | null}>({});

  const [activeSportFilter, setActiveSportFilter] = useState<Sport | 'all'>('all');

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.warn("Geolocation denied. Using default location.", error);
        setUserLocation(DEFAULT_LOCATION);
      }
    );
  }, []);

  useEffect(() => {
    if (userLocation) {
      const facilitiesWithDistance = allFacilities.map(f => ({
        ...f,
        distance_m: getDistance(userLocation.lat, userLocation.lng, f.location.lat, f.location.lng)
      })).sort((a, b) => a.distance_m - b.distance_m);
      setFacilities(facilitiesWithDistance);
    }
  }, [userLocation, allFacilities]);

  const filteredFacilities = useMemo(() => {
    if (activeSportFilter === 'all') {
      return facilities;
    }
    return facilities.filter(f => f.sports.includes(activeSportFilter));
  }, [facilities, activeSportFilter]);

  useEffect(() => {
    if (debouncedBounds) {
      const visible = filteredFacilities.filter(f =>
        debouncedBounds.contains([f.location.lat, f.location.lng])
      );
      setVisibleFacilities(visible);
    } else {
        setVisibleFacilities(filteredFacilities.slice(0, 10)); // Show initial list
    }
  }, [debouncedBounds, filteredFacilities]);

  const handleMarkerClick = useCallback((facilityId: string) => {
    setHighlightedFacilityId(facilityId);
    const facilityElement = facilityRefs.current[facilityId];
    if (facilityElement && facilityListRef.current) {
        facilityListRef.current.scrollTo({
            top: facilityElement.offsetTop - facilityListRef.current.offsetTop,
            behavior: 'smooth'
        });
    }
  }, []);

  const handleCardHover = (facilityId: string | null) => {
      setHighlightedFacilityId(facilityId);
  }

  const mapCenter: [number, number] = useMemo(() => 
    userLocation ? [userLocation.lat, userLocation.lng] : [DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lng], 
    [userLocation]
  );
  
  const sports = useMemo(() => Array.from(new Set(allFacilities.flatMap(f => f.sports))), [allFacilities]);

  if (!userLocation) {
      return <div className="flex items-center justify-center h-screen bg-gray-100"><div className="text-lg">Acquiring location...</div></div>
  }

  return (
    <div className="h-screen w-screen flex flex-col md:flex-row overflow-hidden">
      {/* List / Bottom Sheet */}
      <div className="absolute bottom-0 left-0 right-0 md:static md:w-1/3 lg:w-1/4 h-1/3 md:h-full flex flex-col bg-white shadow-2xl md:shadow-lg rounded-t-2xl md:rounded-none z-10">
          <div className="p-4 border-b">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Find a Hall</h1>
                <button onClick={() => setView({ name: 'admin' })} className="text-sm bg-gray-700 text-white font-semibold py-2 px-3 rounded-lg hover:bg-gray-800 transition flex items-center">
                    <Icons name="Plus" className="w-4 h-4 mr-1" />
                    Add Facility
                </button>
              </div>
              <div className="mt-2 overflow-x-auto pb-2 -mx-4 px-4">
                  <div className="flex space-x-2">
                    <button onClick={() => setActiveSportFilter('all')} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${activeSportFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>All</button>
                    {sports.map(sport => (
                        <button key={sport} onClick={() => setActiveSportFilter(sport)} className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition ${activeSportFilter === sport ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>
                            {sportToEmoji[sport]} {capitalize(sport)}
                        </button>
                    ))}
                  </div>
              </div>
          </div>
          <div ref={facilityListRef} className="flex-1 overflow-y-auto p-2">
            {visibleFacilities.length > 0 ? (
                visibleFacilities.map(facility => (
                    <div key={facility.id} ref={el => facilityRefs.current[facility.id] = el} onMouseEnter={() => handleCardHover(facility.id)} onMouseLeave={() => handleCardHover(null)}>
                        <FacilityCard facility={facility} onClick={() => setView({ name: 'details', facilityId: facility.id})} isHighlighted={highlightedFacilityId === facility.id} />
                    </div>
                ))
            ) : (
                <div className="p-4 text-center text-gray-500">
                    <p className="font-semibold">No facilities found in this area.</p>
                    <p className="text-sm">Try moving the map or changing filters.</p>
                </div>
            )}
          </div>
      </div>

      {/* Map View */}
      <div className="flex-1 h-2/3 md:h-full">
        <MapView
          facilities={filteredFacilities}
          userLocation={userLocation}
          onMarkerClick={handleMarkerClick}
          onBoundsChange={setMapBounds}
          highlightedFacilityId={highlightedFacilityId}
          center={mapCenter}
          zoom={13}
        />
      </div>
    </div>
  );
};

export default Home;
