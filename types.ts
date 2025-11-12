
export enum Sport {
  Basketball = "basketball",
  Volleyball = "volleyball",
  Badminton = "badminton",
  Futsal = "futsal",
  Handball = "handball",
  Tennis = "tennis",
}

export enum Amenity {
  ChangingRooms = "changing_rooms",
  Showers = "showers",
  EquipmentRental = "equipment_rental",
  WheelchairAccess = "wheelchair_access",
  Parking = "parking",
  WiFi = "wifi",
}

export enum Surface {
  Wood = "wood",
  Rubber = "rubber",
  Tartan = "tartan",
}

export enum FacilityType {
  School = "school",
  CommunityCenter = "community_center",
}

export interface Location {
  lat: number;
  lng: number;
  address: string;
  city: string;
  postcode: string;
}

export interface Photo {
  url: string;
  alt: string;
}

export interface OpeningHours {
  [key: string]: { start: string; end: string }[];
}

export interface Pricing {
  type: "paid" | "free";
  currency?: "PLN";
  hourly?: number;
}

export interface AvailabilitySlot {
  date: string; // YYYY-MM-DD
  slots: string[]; // "HH:MM-HH:MM"
}

export interface Contact {
  name: string;
  role: string;
  email: string;
  phone: string;
  preferred_method?: 'email' | 'phone';
}

export interface Dimension {
  length: number;
  width: number;
  height?: number;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  dimensions: Dimension;
  type: FacilityType;
  location: Location;
  distance_m: number;
  photos: Photo[];
  sports: Sport[];
  amenities: Amenity[];
  surface: Surface;
  opening_hours: OpeningHours;
  pricing: Pricing;
  rules: string[];
  availability: AvailabilitySlot[];
  contact: Contact;
  last_updated: string;
}

export interface BookingRequest {
  facility_id: string;
  user: {
    name: string;
    email: string;
    phone: string;
  };
  sport: Sport;
  preferred_date: string;
  preferred_time: string;
  notes: string;
  consent: boolean;
}

export interface BookingDetails extends BookingRequest {
  facilityName: string;
}

export type View =
  | { name: 'home' }
  | { name: 'details'; facilityId: string }
  | { name: 'booking'; facilityId: string; selectedSlot: string | null; selectedDate: string | null }
  | { name: 'success'; bookingDetails: BookingDetails }
  | { name: 'admin' };
