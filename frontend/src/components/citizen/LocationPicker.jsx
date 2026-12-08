import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import { LocateFixed, MapPin } from 'lucide-react';

// Fix default marker icons for bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

const DEFAULT_CENTER = [18.5204, 73.8567]; // Pune, India

const RecenterMap = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position) map.setView(position, 16);
  }, [position]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
};

const ClickHandler = ({ onSelect }) => {
  useMapEvents({
    click(e) {
      onSelect([e.latlng.lat, e.latlng.lng]);
    }
  });
  return null;
};

const LocationPicker = ({ value, onChange }) => {
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');
  const position = value?.lat && value?.lng ? [value.lat, value.lng] : null;

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser. Please select your location manually on the map.');
      return;
    }
    setLocating(true);
    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
      },
      () => {
        setLocationError('Location permission denied or unavailable. Please select your location manually on the map.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleMapSelect = ([lat, lng]) => {
    onChange({ lat, lng });
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <button type="button" onClick={useCurrentLocation} disabled={locating} className="btn-accent">
          <LocateFixed size={16} /> {locating ? 'Fetching location...' : 'Use My Current Location'}
        </button>
        <p className="text-xs text-civic-400">or click anywhere on the map to place a pin manually</p>
      </div>

      {locationError && (
        <p className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-700">{locationError}</p>
      )}

      <div className="h-72 w-full overflow-hidden rounded-2xl border border-civic-200">
        <MapContainer center={position || DEFAULT_CENTER} zoom={position ? 16 : 12} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ClickHandler onSelect={handleMapSelect} />
          {position && (
            <>
              <Marker position={position} />
              <RecenterMap position={position} />
            </>
          )}
        </MapContainer>
      </div>

      {position ? (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-civic-500">
          <MapPin size={13} className="text-signal-600" />
          Location selected: {position[0].toFixed(5)}, {position[1].toFixed(5)}
        </p>
      ) : (
        <p className="mt-2 text-xs text-civic-400">No location selected yet.</p>
      )}
    </div>
  );
};

export default LocationPicker;
