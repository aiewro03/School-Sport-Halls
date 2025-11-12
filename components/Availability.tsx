
import React, { useState, useMemo } from 'react';
import { AvailabilitySlot } from '../types';
import Icons from './Icons';

interface AvailabilityProps {
  availability: AvailabilitySlot[];
  onSlotSelect: (date: string, slot: string) => void;
  selectedDate: string | null;
  selectedSlot: string | null;
}

const Availability: React.FC<AvailabilityProps> = ({ availability, onSlotSelect, selectedDate: initialSelectedDate, selectedSlot: initialSelectedSlot }) => {
  const [currentDate, setCurrentDate] = useState(new Date('2025-11-13T12:00:00Z'));
  const [selectedDay, setSelectedDay] = useState<string | null>(initialSelectedDate);

  const weekDays = useMemo(() => {
    const startOfWeek = new Date(currentDate);
    // Note: For a real app, use a date library for robust date manipulation
    // startOfWeek.setDate(currentDate.getDate() - currentDate.getDay() + (currentDate.getDay() === 0 ? -6 : 1));
    return Array.from({ length: 7 }).map((_, i) => {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      return day;
    });
  }, [currentDate]);
  
  const handleDateChange = (direction: 'prev' | 'next') => {
      const newDate = new Date(currentDate);
      newDate.setDate(newDate.getDate() + (direction === 'prev' ? -7 : 7));
      setCurrentDate(newDate);
  };

  const getSlotsForDate = (date: string) => {
    const dayData = availability.find(d => d.date === date);
    return dayData ? dayData.slots : [];
  };
  
  if (!selectedDay && weekDays.length > 0) {
      setSelectedDay(weekDays[0].toISOString().split('T')[0]);
  }

  const slotsForSelectedDay = selectedDay ? getSlotsForDate(selectedDay) : [];

  return (
    <div className="bg-white rounded-lg p-4">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Availability</h3>
      
      {/* Day Selector */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => handleDateChange('prev')} className="p-2 rounded-full hover:bg-gray-100"><Icons name="ChevronLeft" className="w-5 h-5 text-gray-600"/></button>
        <div className="flex space-x-1 sm:space-x-2">
            {weekDays.map(day => {
                const dateString = day.toISOString().split('T')[0];
                const isSelected = selectedDay === dateString;
                const hasSlots = getSlotsForDate(dateString).length > 0;

                return (
                    <button
                        key={dateString}
                        onClick={() => setSelectedDay(dateString)}
                        className={`flex flex-col items-center justify-center w-10 h-14 sm:w-12 sm:h-16 rounded-lg transition-colors duration-200 ${
                            isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        <span className="text-xs font-medium">{day.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                        <span className="text-lg font-bold">{day.getDate()}</span>
                        {hasSlots && <div className={`w-1.5 h-1.5 rounded-full mt-1 ${isSelected ? 'bg-white' : 'bg-green-500'}`}></div>}
                    </button>
                )
            })}
        </div>
        <button onClick={() => handleDateChange('next')} className="p-2 rounded-full hover:bg-gray-100"><Icons name="ChevronRight" className="w-5 h-5 text-gray-600"/></button>
      </div>

      {/* Time Slots */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {slotsForSelectedDay.length > 0 ? (
          slotsForSelectedDay.map(slot => {
            const isSelected = selectedDay === initialSelectedDate && slot === initialSelectedSlot;
            return (
              <button
                key={slot}
                onClick={() => selectedDay && onSlotSelect(selectedDay, slot)}
                className={`p-3 rounded-lg text-center font-semibold text-sm transition-colors duration-200 ${
                    isSelected ? 'bg-blue-600 text-white ring-2 ring-blue-300' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                }`}
              >
                {slot}
              </button>
            );
          })
        ) : (
          <p className="col-span-full text-center text-gray-500 py-4">Fully booked for this day. Pick another date.</p>
        )}
      </div>
    </div>
  );
};

export default Availability;
