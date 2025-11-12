import React, { useEffect, useRef, useState } from 'react';
import { Facility, FacilityType } from '../types';

// Declare L to satisfy TypeScript since it's loaded from a script
declare var L: any;

interface MapViewProps {
  facilities: Facility[];
  userLocation: { lat: number; lng: number } | null;
  onMarkerClick: (facilityId: string) => void;
  // Fix: Cannot find namespace 'L'. Replaced L.LatLngBounds with any.
  onBoundsChange: (bounds: any) => void;
  highlightedFacilityId: string | null;
  center: [number, number];
  zoom: number;
}

const MapView: React.FC<MapViewProps> = ({ facilities, userLocation, onMarkerClick, onBoundsChange, highlightedFacilityId, center, zoom }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  // Fix: Cannot find namespace 'L'. Replaced L.Map with any.
  const mapRef = useRef<any | null>(null);
  const markersRef = useRef<any>(null); // To hold the marker cluster group
  // Fix: Cannot find namespace 'L'. Replaced L.Marker with any.
  const highlightedMarkerRef = useRef<any | null>(null);

  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current) {
      const map = L.map(mapContainerRef.current).setView(center, zoom);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      
      map.on('moveend', () => {
          onBoundsChange(map.getBounds());
      });

      mapRef.current = map;
      markersRef.current = L.markerClusterGroup();
      map.addLayer(markersRef.current);
    }
  }, [center, zoom, onBoundsChange]);
  
  useEffect(() => {
    if(mapRef.current && center) {
        mapRef.current.setView(center, mapRef.current.getZoom());
    }
  }, [center]);

  useEffect(() => {
    if (mapRef.current && markersRef.current) {
      markersRef.current.clearLayers();
      // Fix: Cannot find namespace 'L'. Replaced L.Marker[] with any[].
      const newMarkers: any[] = [];
      
      facilities.forEach((facility) => {
        const iconHtml = facility.type === FacilityType.School ? 
          `<div class="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg border-2 border-white">🏫</div>` :
          `<div class="bg-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg border-2 border-white">🏢</div>`;

        const customIcon = L.divIcon({
          html: iconHtml,
          className: 'custom-div-icon',
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16]
        });

        const marker = L.marker([facility.location.lat, facility.location.lng], { icon: customIcon });
        marker.on('click', () => onMarkerClick(facility.id));
        marker.facilityId = facility.id; // Store facilityId on marker
        newMarkers.push(marker);
      });
      markersRef.current.addLayers(newMarkers);
    }
  }, [facilities, onMarkerClick]);
  
  useEffect(() => {
    if (highlightedMarkerRef.current) {
      // Reset previous highlighted marker
      // Fix: Cannot find namespace 'L'. Removed type assertion to L.DivIcon.
      const oldIcon = highlightedMarkerRef.current.getIcon();
      if (oldIcon.options.html) {
         oldIcon.options.html = oldIcon.options.html.replace('ring-4 ring-yellow-400', '');
         highlightedMarkerRef.current.setIcon(oldIcon);
      }
    }
    
    if (highlightedFacilityId && markersRef.current) {
      const layers = markersRef.current.getLayers();
      const targetMarker = layers.find((layer: any) => layer.facilityId === highlightedFacilityId);
      
      if (targetMarker) {
        markersRef.current.zoomToShowLayer(targetMarker, () => {
          // Fix: Cannot find namespace 'L'. Removed type assertion to L.DivIcon.
          const newIcon = targetMarker.getIcon();
          if (newIcon.options.html) {
            newIcon.options.html = newIcon.options.html.replace('<div class="', '<div class="ring-4 ring-yellow-400 ');
            targetMarker.setIcon(newIcon);
          }
          highlightedMarkerRef.current = targetMarker;
        });
      }
    }
  }, [highlightedFacilityId]);

  return <div ref={mapContainerRef} className="h-full w-full z-0" />;
};

export default MapView;