import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Inbox, Clock, Loader2, CheckCircle2, AlertTriangle, Timer, ArrowRight, Users } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout.jsx';
import { StatusBadge, PriorityBadge } from '../../components/common/Badges.jsx';
import { CardSkeleton } from '../../components/common/Skeleton.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import api from '../../api/axios.js';
import { formatDate } from '../../utils/constants.js';

const statCards = [
  { key: 'total', label: 'Total Complaints', icon: Inbox, color: 'bg-civic-700' },
  { key: 'pending', label: 'Pending', icon: Clock, color: 'bg-amber-500' },
  { key: 'inProgress', label: 'In Progress', icon: Loader2, color: 'bg-signal-500' },
  { key: 'resolved', label: 'Resolved', icon: CheckCircle2, color: 'bg-civic-600' },
  { key: 'critical', label: 'Critical (open)', icon: AlertTriangle, color: 'bg-coral-500' },
  { key: 'avgResolutionHours', label: 'Avg. Resolution (hrs)', icon: Timer, color: 'bg-civic-500' }
];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, complaintsRes] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/admin/complaints')
        ]);
        setStats(statsRes.data.stats);
        setRecentComplaints(complaintsRes.data.complaints.slice(0, 8));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <AdminLayout>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-civic-900">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-civic-500">City-wide overview of civic complaints and performance.</p>
        </div>
        <Link to="/admin/complaints" className="btn-primary">
          View All Complaints <ArrowRight size={16} />
        </Link>
      </div>

      {loading ? (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {statCards.map((s) => (
            <div key={s.key} className="card flex items-center justify-between">
              <div>
                <p className="text-sm text-civic-400">{s.label}</p>
                <p className="mt-1 text-3xl font-bold text-civic-900">{stats?.[s.key] ?? 0}</p>
              </div>
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.color} text-white`}>
                <s.icon size={20} />
              </span>
            </div>
          ))}
          <div className="card flex items-center justify-between">
            <div>
              <p className="text-sm text-civic-400">Registered Citizens</p>
              <p className="mt-1 text-3xl font-bold text-civic-900">{stats?.totalCitizens ?? 0}</p>
            </div>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-civic-800 text-white">
              <Users size={20} />
            </span>
          </div>
        </div>
      )}

      <div className="mt-8 card">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-civic-900">Recent Complaints</h2>
          <Link to="/admin/complaints" className="flex items-center gap-1 text-sm font-medium text-signal-600 hover:underline">
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="mt-4 space-y-3">
            {[1, 2, 3].map((i) => <div key={i} className="h-16 animate-pulse rounded-xl bg-civic-50" />)}
          </div>
        ) : recentComplaints.length === 0 ? (
          <div className="mt-4"><EmptyState title="No complaints submitted yet" /></div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr className="border-b border-civic-100 text-xs uppercase tracking-wide text-civic-400">
                  <th className="pb-3 font-medium">Complaint ID</th>
                  <th className="pb-3 font-medium">Citizen</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Priority</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {recentComplaints.map((c) => (
                  <tr key={c._id} className="border-b border-civic-50 last:border-0">
                    <td className="py-3 font-medium text-civic-800">{c.complaintId}</td>
                    <td className="py-3 text-civic-600">{c.citizen?.name}</td>
                    <td className="py-3 text-civic-600">{c.category}</td>
                    <td className="py-3 text-civic-500">{formatDate(c.createdAt)}</td>
                    <td className="py-3"><PriorityBadge priority={c.priority} /></td>
                    <td className="py-3"><StatusBadge status={c.status} /></td>
                    <td className="py-3 text-right">
                      <Link to={`/admin/complaints/${c._id}`} className="text-sm font-medium text-signal-600 hover:underline">
                        Manage
                      </Link>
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

export default AdminDashboard;
