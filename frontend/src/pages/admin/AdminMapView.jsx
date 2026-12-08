import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import AdminLayout from '../../components/admin/AdminLayout.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import api from '../../api/axios.js';
import { STATUS_LIST, PRIORITY_LIST, CATEGORIES } from '../../utils/constants.js';

delete L.Icon.Default.prototype._getIconUrl;

const priorityColors = { Low: '#2f7286', Medium: '#e89b1f', High: '#c67c11', Critical: '#e14a34' };

const createIcon = (color) =>
  L.divIcon({
    className: '',
    html: `<div style="background:${color};width:16px;height:16px;border-radius:50%;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.4)"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });

const AdminMapView = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: 'All', category: 'All', priority: 'All' });
  const navigate = useNavigate();

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/map-data', { params: filters });
      setComplaints(data.complaints);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [filters]); // eslint-disable-line react-hooks/exhaustive-deps

  const update = (key) => (e) => setFilters((f) => ({ ...f, [key]: e.target.value }));

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-civic-900">Map View</h1>
      <p className="mt-1 text-sm text-civic-500">Geographic distribution of all reported complaints.</p>

      <div className="card mt-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <select value={filters.status} onChange={update('status')} className="input-field">
            <option value="All">All Statuses</option>
            {STATUS_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={filters.category} onChange={update('category')} className="input-field">
            <option value="All">All Categories</option>
            {CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
          <select value={filters.priority} onChange={update('priority')} className="input-field">
            <option value="All">All Priorities</option>
            {PRIORITY_LIST.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div className="mt-4 h-[520px] overflow-hidden rounded-2xl border border-civic-100">
          {loading ? (
            <LoadingSpinner label="Loading map data..." />
          ) : (
            <MapContainer center={[18.5204, 73.8567]} zoom={12} style={{ height: '100%', width: '100%' }}>
              <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {complaints.map((c) => (
                <Marker
                  key={c._id}
                  position={[c.latitude, c.longitude]}
                  icon={createIcon(priorityColors[c.priority] || '#2f7286')}
                >
                  <Popup>
                    <div className="text-sm">
                      <p className="font-semibold">{c.complaintId}</p>
                      <p className="text-xs text-civic-500">{c.category} · {c.status} · {c.priority}</p>
                      <p className="mt-1 text-xs">{c.description?.slice(0, 80)}...</p>
                      <button
                        onClick={() => navigate(`/admin/complaints/${c._id}`)}
                        className="mt-2 text-xs font-semibold text-signal-600 hover:underline"
                      >
                        View details
                      </button>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-4 text-xs text-civic-500">
          {Object.entries(priorityColors).map(([label, color]) => (
            <span key={label} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} /> {label}
            </span>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminMapView;
