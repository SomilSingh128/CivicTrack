import { useEffect, useState } from 'react';
import { Search, Power, UserRound } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import api from '../../api/axios.js';
import { useToast } from '../../context/ToastContext.jsx';
import { formatDate } from '../../utils/constants.js';

const AdminCitizens = () => {
  const [citizens, setCitizens] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/citizens', { params: { search } });
      setCitizens(data.citizens);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(load, 300);
    return () => clearTimeout(timeout);
  }, [search]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleStatus = async (citizen) => {
    try {
      await api.put(`/citizens/${citizen._id}/toggle-status`);
      showToast(`Citizen account ${citizen.isActive ? 'deactivated' : 'activated'}.`, 'success');
      load();
    } catch (err) {
      showToast('Failed to update citizen status.', 'error');
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-civic-900">Citizens</h1>
      <p className="mt-1 text-sm text-civic-500">View and manage registered citizen accounts.</p>

      <div className="card mt-6">
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-civic-300" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or mobile..."
            className="input-field pl-10"
          />
        </div>
      </div>

      <div className="card mt-6">
        {loading ? (
          <p className="text-sm text-civic-400">Loading...</p>
        ) : citizens.length === 0 ? (
          <EmptyState title="No citizens found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr className="border-b border-civic-100 text-xs uppercase tracking-wide text-civic-400">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Contact</th>
                  <th className="pb-3 font-medium">Ward</th>
                  <th className="pb-3 font-medium">Joined</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {citizens.map((c) => (
                  <tr key={c._id} className="border-b border-civic-50 last:border-0">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-civic-100 text-civic-600"><UserRound size={14} /></span>
                        <span className="font-medium text-civic-800">{c.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-civic-500">{c.email}<br /><span className="text-xs">{c.mobile}</span></td>
                    <td className="py-3 text-civic-600">{c.ward || '—'}</td>
                    <td className="py-3 text-civic-500">{formatDate(c.createdAt)}</td>
                    <td className="py-3">
                      <span className={`badge ${c.isActive ? 'bg-signal-50 text-signal-700 border border-signal-200' : 'bg-red-50 text-coral-600 border border-red-200'}`}>
                        {c.isActive ? 'Active' : 'Deactivated'}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => toggleStatus(c)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-civic-500 hover:text-civic-800"
                      >
                        <Power size={13} /> {c.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminCitizens;
