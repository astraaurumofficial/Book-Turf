"use client";

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Link from 'next/link';
import L from 'leaflet';

export type TurfLocation = {
  id: string;
  name: string;
  price: number;
  lat: number;
  lng: number;
};

interface MapViewProps {
  turfs: TurfLocation[];
}

const createCustomIcon = (price: number, id: string) => L.divIcon({
  className: 'bg-transparent border-none',
  html: `<a href="/turf/${id}" class="flex items-center justify-center gap-1 bg-black/80 backdrop-blur-md border border-emerald-500 text-white font-bold px-3 py-1.5 rounded-full shadow-[0_4px_12px_rgba(16,185,129,0.5)] hover:bg-emerald-500 hover:text-black transition-all" style="text-decoration: none; width: max-content;">
    <span class="text-emerald-400">₹</span>${price}
  </a>`,
  iconSize: [80, 40],
  iconAnchor: [40, 40],
});

export function MapView({ turfs }: MapViewProps) {
  // Center roughly around Coimbatore
  const center = { lat: 11.0168, lng: 76.9558 };

  return (
    <div className="w-full h-full min-h-[500px] rounded-xl overflow-hidden border border-white/10 shadow-xl relative z-0">
      <MapContainer 
        center={center} 
        zoom={12} 
        style={{ width: '100%', height: '100%', background: '#0a0a0a' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {turfs.map(turf => (
          <Marker 
            key={turf.id} 
            position={[turf.lat, turf.lng]} 
            icon={createCustomIcon(turf.price, turf.id)}
          >
            <Popup className="dark-popup">
               <div className="font-bold">{turf.name}</div>
               <div className="text-sm text-gray-600 mb-2">₹{turf.price} / hr</div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
