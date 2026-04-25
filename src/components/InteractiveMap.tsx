import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Project } from '../types';
import { Navigation, MapPin } from 'lucide-react';

// Fix for default marker icons in React-Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

const getStatusColor = (status: string) => {
  switch (status) {
    case 'on-track': return '#00FF88'; // Vibrant Green
    case 'delayed': return '#f59e0b'; // Amber
    case 'problematic': return '#FF4D4D'; // Vibrant Red
    case 'completed': return '#3b82f6'; // Blue
    default: return '#6b7280'; // Gray
  }
};

const CustomMarker = ({ project, onClick }: { project: Project; onClick: (p: Project) => void }) => {
  const icon = L.divIcon({
    className: 'custom-div-icon',
    html: `<div class="flex flex-col items-center">
             <div style="background-color: ${getStatusColor(project.status)}; width: 24px; height: 24px; border-radius: 50%; border: 4px solid rgba(0,0,0,0.2); box-shadow: 0 0 20px ${getStatusColor(project.status)}66;"></div>
             <div class="mt-1 bg-black/80 backdrop-blur px-2 py-0.5 rounded border border-[#222] text-[8px] text-white whitespace-nowrap">${project.title}</div>
           </div>`,
    iconSize: [24, 40],
    iconAnchor: [12, 12]
  });

  return (
    <Marker position={[project.lat, project.lng]} icon={icon} eventHandlers={{ click: () => onClick(project) }}>
      <Popup>
        <div className="p-2 bg-[#111] text-white">
          <p className="font-bold text-xs mb-1 uppercase tracking-tight">{project.title}</p>
          <div className="flex items-center gap-1.5 text-[10px] text-[#888] mb-2 uppercase font-bold tracking-widest">
             <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: getStatusColor(project.status) }}></span>
             {project.status.replace('-', ' ')}
          </div>
          <button 
            onClick={() => onClick(project)}
            className="text-[10px] text-[#00FF88] font-bold uppercase tracking-widest hover:underline"
          >
            Open Passport
          </button>
        </div>
      </Popup>
    </Marker>
  );
};

export default function InteractiveMap({ projects, onProjectSelect }: { projects: Project[]; onProjectSelect: (p: Project) => void }) {
  const [center, setCenter] = useState<[number, number]>([41.2995, 69.2401]); // Tashkent default

  return (
    <div className="h-full w-full relative z-0">
      <MapContainer center={center} zoom={11} style={{ height: '100%', width: '100%' }} zoomControl={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {projects.map(project => (
          <CustomMarker key={project.id} project={project} onClick={onProjectSelect} />
        ))}
      </MapContainer>
    </div>
  );
}
