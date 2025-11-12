
import { Amenity, Sport, Surface } from "../types";

export function capitalize(s: string) {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, " ");
}

export function formatDistance(meters: number): string {
    if (meters < 1000) {
        return `${Math.round(meters)} m`;
    }
    return `${(meters / 1000).toFixed(1)} km`;
}

export const sportToEmoji: Record<Sport, string> = {
    [Sport.Basketball]: '🏀',
    [Sport.Volleyball]: '🏐',
    [Sport.Badminton]: '🏸',
    [Sport.Futsal]: '⚽',
    [Sport.Handball]: '🤾',
    [Sport.Tennis]: '🎾',
};

export const amenityToIcon: Record<Amenity, string> = {
    [Amenity.ChangingRooms]: 'ChangingRooms',
    [Amenity.Showers]: 'Showers',
    [Amenity.EquipmentRental]: 'Equipment',
    [Amenity.WheelchairAccess]: 'Wheelchair',
    [Amenity.Parking]: 'Parking',
    [Amenity.WiFi]: 'Wifi',
};

export const surfaceToIcon: Record<Surface, string> = {
    [Surface.Wood]: 'Wood',
    [Surface.Rubber]: 'Rubber',
    [Surface.Tartan]: 'Tartan'
}
