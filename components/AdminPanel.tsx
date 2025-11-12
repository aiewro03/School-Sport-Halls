import React, { useState, useRef, ChangeEvent } from 'react';
import { View, Facility, Photo, Sport, Amenity, Surface, FacilityType, Contact, Dimension, OpeningHours, Location, Pricing } from '../types';
import Icons from './Icons';
import { capitalize, sportToEmoji } from '../utils/helpers';

interface AdminPanelProps {
  setView: (view: View) => void;
  onAddFacility: (facility: Omit<Facility, 'id' | 'distance_m' | 'last_updated' | 'availability'>) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ setView, onAddFacility }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const totalSteps = 5;

    // Form state
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [dimensions, setDimensions] = useState<Dimension>({ length: 0, width: 0, height: 0 });
    const [location, setLocation] = useState<Partial<Location>>({ address: '', city: '', postcode: '' });
    const [sports, setSports] = useState<Sport[]>([]);
    const [amenities, setAmenities] = useState<Amenity[]>([]);
    const [surface, setSurface] = useState<Surface>(Surface.Wood);
    const [openingHours, setOpeningHours] = useState<OpeningHours>({});
    const [rules, setRules] = useState<string[]>(['']);
    const [contact, setContact] = useState<Partial<Contact>>({ name: '', role: '', email: '', phone: '', preferred_method: 'email' });
    const [pricing, setPricing] = useState<Pricing>({type: 'free'});

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    const handleBack = () => setCurrentStep(prev => Math.max(prev - 1, 1));
    
    const handleSubmit = () => {
        const newFacility = {
            name, description, dimensions, photos, sports, amenities, surface, opening_hours: openingHours, rules, contact, pricing,
            type: FacilityType.School, // Default type
            location: {
                lat: 51.11, // Mock lat/lng for prototype
                lng: 17.03,
                address: location.address || '',
                city: location.city || '',
                postcode: location.postcode || ''
            },
        };
        onAddFacility(newFacility as any);
    }

    const handlePhotoUpload = (event: ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            // FIX: Explicitly type `file` as `File` to resolve type inference issue.
            const fileArray = Array.from(event.target.files).map((file: File) => ({
                url: URL.createObjectURL(file),
                alt: file.name
            }));
            setPhotos(prevPhotos => [...prevPhotos, ...fileArray]);
        }
    };
    
    const removePhoto = (url: string) => {
        setPhotos(photos.filter(p => p.url !== url));
    };

    const handleSportToggle = (sport: Sport) => {
        setSports(prev => prev.includes(sport) ? prev.filter(s => s !== sport) : [...prev, sport]);
    };
    const handleAmenityToggle = (amenity: Amenity) => {
        setAmenities(prev => prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]);
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1: return <Step1Photos />;
            case 2: return <Step2Details />;
            case 3: return <Step3Features />;
            case 4: return <Step4Availability />;
            case 5: return <Step5Contact />;
            default: return null;
        }
    }
    
    const Step1Photos = () => (
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Add photos of your facility</h2>
        <p className="text-gray-600 mt-1">First impressions count! Add clear photos to attract users.</p>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div key={photo.url} className="relative group">
              <img src={photo.url} alt={photo.alt} className="w-full h-32 object-cover rounded-lg shadow-md" />
              <button onClick={() => removePhoto(photo.url)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Icons name="Trash2" className="w-4 h-4" />
              </button>
            </div>
          ))}
          <div
            className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50 hover:border-blue-500"
            onClick={() => fileInputRef.current?.click()}
          >
            <Icons name="UploadCloud" className="w-8 h-8" />
            <span className="text-sm font-semibold mt-1">Add Photos</span>
          </div>
        </div>
        <input type="file" multiple accept="image/*" capture="environment" ref={fileInputRef} onChange={handlePhotoUpload} className="hidden" />
      </div>
    );
    
    const Step2Details = () => (
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Tell us about your facility</h2>
        <p className="text-gray-600 mt-1">Provide the basic details so people can find you.</p>
        <div className="mt-6 space-y-4">
          <div><label className="block text-sm font-medium text-gray-700">Facility Name</label><input type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Short Description</label><textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea></div>
          <div><label className="block text-sm font-medium text-gray-700">Address</label><input type="text" value={location.address} onChange={e => setLocation({...location, address: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700">City</label><input type="text" value={location.city} onChange={e => setLocation({...location, city: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
            <div><label className="block text-sm font-medium text-gray-700">Postcode</label><input type="text" value={location.postcode} onChange={e => setLocation({...location, postcode: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
          </div>
          <label className="block text-sm font-medium text-gray-700">Dimensions (in meters)</label>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="text-xs text-gray-500">Length</label><input type="number" value={dimensions.length} onChange={e => setDimensions({...dimensions, length: +e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
            <div><label className="text-xs text-gray-500">Width</label><input type="number" value={dimensions.width} onChange={e => setDimensions({...dimensions, width: +e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
            <div><label className="text-xs text-gray-500">Height (opt.)</label><input type="number" value={dimensions.height} onChange={e => setDimensions({...dimensions, height: +e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
          </div>
        </div>
      </div>
    );
    
    const Step3Features = () => (
      <div>
        <h2 className="text-2xl font-bold text-gray-800">What makes your facility special?</h2>
        <p className="text-gray-600 mt-1">Select all applicable sports, amenities, and the surface type.</p>
        <div className="mt-6 space-y-6">
            <div><h3 className="font-semibold text-gray-700">Sports</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                    {Object.values(Sport).map(s => <button key={s} onClick={() => handleSportToggle(s)} className={`p-3 rounded-lg text-left font-semibold text-sm transition-colors duration-200 flex items-center ${sports.includes(s) ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>{sportToEmoji[s]} <span className="ml-2">{capitalize(s)}</span></button>)}
                </div>
            </div>
            <div><h3 className="font-semibold text-gray-700">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                    {Object.values(Amenity).map(a => <button key={a} onClick={() => handleAmenityToggle(a)} className={`p-3 rounded-lg text-left font-semibold text-sm transition-colors duration-200 flex items-center ${amenities.includes(a) ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>{capitalize(a)}</button>)}
                </div>
            </div>
            <div><h3 className="font-semibold text-gray-700">Surface Type</h3>
                <div className="flex space-x-2 mt-2">
                    {Object.values(Surface).map(s => <button key={s} onClick={() => setSurface(s)} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${surface === s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>{capitalize(s)}</button>)}
                </div>
            </div>
        </div>
      </div>
    );

    const Step4Availability = () => (
        <div>
        <h2 className="text-2xl font-bold text-gray-800">Set your opening hours</h2>
        <p className="text-gray-600 mt-1">Let people know when they can book. You can leave days you're closed empty.</p>
        <div className="mt-6 space-y-2">
            {['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map(day => (
            <div key={day} className="grid grid-cols-3 items-center gap-2 bg-white p-2 rounded-md">
                <span className="font-semibold text-gray-700">{capitalize(day)}</span>
                <input type="time" className="px-2 py-1 border border-gray-300 rounded-md" onChange={e => setOpeningHours({...openingHours, [day]: [{start: e.target.value, end: openingHours[day]?.[0]?.end || ''}]})}/>
                <input type="time" className="px-2 py-1 border border-gray-300 rounded-md" onChange={e => setOpeningHours({...openingHours, [day]: [{start: openingHours[day]?.[0]?.start || '', end: e.target.value}]})}/>
            </div>
            ))}
        </div>
        </div>
    );

    const Step5Contact = () => (
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Finally, add your contact info</h2>
        <p className="text-gray-600 mt-1">How should users get in touch with you?</p>
        <div className="mt-6 space-y-4">
          <div><label className="block text-sm font-medium text-gray-700">Contact Person's Name</label><input type="text" value={contact.name} onChange={e => setContact({...contact, name: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Role (e.g., Facility Manager)</label><input type="text" value={contact.role} onChange={e => setContact({...contact, role: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Email</label><input type="email" value={contact.email} onChange={e => setContact({...contact, email: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Phone</label><input type="tel" value={contact.phone} onChange={e => setContact({...contact, phone: e.target.value})} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Rules / Additional Comments</label><textarea value={rules.join('\n')} onChange={e => setRules(e.target.value.split('\n'))} rows={3} placeholder="e.g. Indoor shoes only" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea></div>
        </div>
      </div>
    );

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Header */}
            <div className="bg-white shadow-sm sticky top-0 z-10 p-4 flex items-center">
                <button onClick={() => setView({ name: 'home' })} className="p-2 -ml-2 mr-2 rounded-full hover:bg-gray-100">
                    <Icons name="ArrowLeft" className="w-6 h-6 text-gray-800" />
                </button>
                <div className="flex-1 text-center">
                    <h1 className="text-xl font-bold text-gray-800">Add New Facility</h1>
                    <p className="text-sm text-gray-500">Step {currentStep} of {totalSteps}</p>
                </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 h-1">
                <div className="bg-blue-600 h-1" style={{ width: `${(currentStep / totalSteps) * 100}%`, transition: 'width 0.3s ease-in-out' }}></div>
            </div>

            <div className="flex-1 p-4 sm:p-8 max-w-4xl mx-auto w-full">
                {renderStep()}
            </div>

            {/* Navigation */}
            <div className="bg-white/80 backdrop-blur-sm border-t p-4 sticky bottom-0 flex justify-between">
                <button onClick={handleBack} disabled={currentStep === 1} className="bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed">
                    Back
                </button>
                {currentStep < totalSteps ? (
                    <button onClick={handleNext} className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg">
                        Next
                    </button>
                ) : (
                    <button onClick={handleSubmit} className="bg-green-600 text-white font-bold py-3 px-6 rounded-lg">
                        Publish Facility
                    </button>
                )}
            </div>
        </div>
    );
};

export default AdminPanel;