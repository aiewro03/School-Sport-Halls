
import React from 'react';
import { View, BookingDetails } from '../types';
import Icons from './Icons';

interface SuccessViewProps {
  bookingDetails: BookingDetails;
  setView: (view: View) => void;
}

const SuccessView: React.FC<SuccessViewProps> = ({ bookingDetails, setView }) => {
  return (
    <div className="min-h-screen bg-blue-600 flex flex-col items-center justify-center p-4 text-white">
      <div className="text-center">
        <Icons name="CheckCircle" className="w-20 h-20 mx-auto text-green-300" />
        <h1 className="text-4xl font-bold mt-4">Request Sent!</h1>
        <p className="mt-2 text-blue-100 max-w-md">
          Your booking request for <span className="font-bold">{bookingDetails.facilityName}</span> has been sent. The facility manager will contact you at {bookingDetails.user.email} to confirm.
        </p>
      </div>

      <div className="bg-white/10 p-6 rounded-lg mt-8 w-full max-w-md text-left">
          <h2 className="text-lg font-bold border-b border-white/20 pb-2 mb-4">Request Summary</h2>
          <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Name:</span> {bookingDetails.user.name}</p>
              <p><span className="font-semibold">Facility:</span> {bookingDetails.facilityName}</p>
              <p><span className="font-semibold">Date:</span> {bookingDetails.preferred_date}</p>
              <p><span className="font-semibold">Time:</span> {bookingDetails.preferred_time}</p>
              <p><span className="font-semibold">Sport:</span> {bookingDetails.sport}</p>
          </div>
      </div>

      <button
        onClick={() => setView({ name: 'home' })}
        className="mt-8 w-full max-w-md bg-white text-blue-600 font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition"
      >
        Back to Home
      </button>
    </div>
  );
};

export default SuccessView;
