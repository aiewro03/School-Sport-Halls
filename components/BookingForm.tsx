
import React, { useState } from 'react';
import { Facility, Sport, View, BookingDetails } from '../types';
import Icons from './Icons';
import { capitalize, sportToEmoji } from '../utils/helpers';

interface BookingFormProps {
  facility: Facility;
  selectedSlot: string | null;
  selectedDate: string | null;
  setView: (view: View) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ facility, selectedSlot, selectedDate, setView }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sport, setSport] = useState<Sport>(facility.sports[0]);
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !consent) {
        setError("Please fill all required fields and give consent.");
        return;
    }
    setError('');
    // Mock API call
    console.log("Submitting booking request:", { name, email, phone, sport, notes, consent });
    
    // Simulate success
    const bookingDetails: BookingDetails = {
        facility_id: facility.id,
        facilityName: facility.name,
        user: { name, email, phone },
        sport: sport,
        preferred_date: selectedDate || new Date().toISOString().split('T')[0],
        preferred_time: selectedSlot || 'Any time',
        notes: notes,
        consent: consent,
    };

    setView({ name: 'success', bookingDetails });
  };

  return (
    <div className="min-h-screen bg-gray-50">
        <div className="p-4 bg-white shadow-sm sticky top-0 flex items-center">
            <button onClick={() => setView({ name: 'details', facilityId: facility.id })} className="p-2 -ml-2 mr-2 rounded-full hover:bg-gray-100">
                <Icons name="ChevronLeft" className="w-6 h-6 text-gray-800" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Request Booking</h1>
        </div>
        <div className="p-4 space-y-4">
            <div className="bg-white p-4 rounded-lg border">
                <h2 className="font-bold text-lg">{facility.name}</h2>
                <p className="text-gray-600">{facility.location.address}</p>
                {selectedDate && selectedSlot && (
                    <p className="mt-2 font-semibold text-blue-600 bg-blue-50 p-2 rounded-md">
                        Selected slot: {new Date(selectedDate).toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'long'})}, {selectedSlot}
                    </p>
                )}
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg border space-y-4">
                <h3 className="font-bold text-lg">Your Details</h3>
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                    <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                    <input type="tel" id="phone" value={phone} onChange={e => setPhone(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <div>
                    <label htmlFor="sport" className="block text-sm font-medium text-gray-700">Sport</label>
                    <select id="sport" value={sport} onChange={e => setSport(e.target.value as Sport)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                        {facility.sports.map(s => (
                            <option key={s} value={s}>{sportToEmoji[s]} {capitalize(s)}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Notes (optional)</label>
                    <textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
                </div>
                <div className="flex items-start">
                    <input id="consent" type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"/>
                    <label htmlFor="consent" className="ml-2 block text-sm text-gray-900">I consent to my data being processed for this booking request.</label>
                </div>
                 {error && <p className="text-red-500 text-sm">{error}</p>}
                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition">
                    Submit Request
                </button>
            </form>
        </div>
    </div>
  );
};

export default BookingForm;
