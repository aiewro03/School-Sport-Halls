
import React, { useState } from 'react';
import { View, Facility } from './types';
import Home from './components/Home';
import FacilityDetails from './components/FacilityDetails';
import BookingForm from './components/BookingForm';
import SuccessView from './components/SuccessView';
import { facilities as initialFacilities } from './data/facilities';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  const [view, setView] = useState<View>({ name: 'home' });
  const [facilities, setFacilities] = useState<Facility[]>(initialFacilities);

  const handleAddFacility = (newFacilityData: Omit<Facility, 'id' | 'distance_m' | 'last_updated' | 'availability'>) => {
    const facilityToAdd: Facility = {
        ...newFacilityData,
        id: `fac_${Date.now()}`,
        distance_m: 0, // Will be recalculated in Home component
        availability: [], // Default to empty for new facilities
        last_updated: new Date().toISOString(),
    };
    setFacilities(prev => [...prev, facilityToAdd]);
    setView({ name: 'home' });
  };


  const renderView = () => {
    switch (view.name) {
      case 'home':
        return <Home facilities={facilities} setView={setView} />;
      case 'details': {
        const facility = facilities.find(f => f.id === view.facilityId);
        if (!facility) {
            // In a real app, handle not found error
            return <Home facilities={facilities} setView={setView} />;
        }
        return <FacilityDetails facility={facility} setView={setView} />;
      }
      case 'booking': {
        const facility = facilities.find(f => f.id === view.facilityId);
        if (!facility) {
             return <Home facilities={facilities} setView={setView} />;
        }
        return <BookingForm facility={facility} selectedSlot={view.selectedSlot} selectedDate={view.selectedDate} setView={setView} />;
      }
      case 'success':
          return <SuccessView bookingDetails={view.bookingDetails} setView={setView} />
      case 'admin':
          return <AdminPanel setView={setView} onAddFacility={handleAddFacility} />
      default:
        return <Home facilities={facilities} setView={setView} />;
    }
  };

  return <div className="font-sans">{renderView()}</div>;
};

export default App;
