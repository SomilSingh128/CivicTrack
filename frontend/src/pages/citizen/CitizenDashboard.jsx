import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FilePlus2, ListChecks, Inbox, Clock, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';
import CitizenLayout from '../../components/citizen/CitizenLayout.jsx';
import { StatusBadge, PriorityBadge } from '../../components/common/Badges.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { CardSkeleton } from '../../components/common/Skeleton.jsx';
import api from '../../api/axios.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { formatDate } from '../../utils/constants.js';

const statCards = [
  { key: 'total', label: 'Total Complaints', icon: Inbox, color: 'bg-civic-700' },
  { key: 'pending', label: 'Pending', icon: Clock, color: 'bg-amber-500' },
  { key: 'inProgress', label: 'In Progress', icon: Loader2, color: 'bg-signal-500' },
  { key: 'resolved', label: 'Resolved', icon: CheckCircle2, color: 'bg-civic-600' }
];

const CitizenDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/complaints/stats/summary');
        setStats(data.stats);
        setRecent(data.recent);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <CitizenLayout>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-civic-900">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="mt-1 text-sm text-civic-500">Here's an overview of your civic complaints.</p>
        </div>
        <div className="mt-4 flex gap-3 sm:mt-0">
          <Link to="/report" className="btn-primary"><FilePlus2 size={16} /> Report New Issue</Link>
          <Link to="/complaints" className="btn-secondary"><ListChecks size={16} /> Track Complaints</Link>
        </div>
      </div>

      {loading ? (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
        </div>
      )}

      <div className="mt-8 card">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-civic-900">Recent Complaints</h2>
          <Link to="/complaints" className="flex items-center gap-1 text-sm font-medium text-signal-600 hover:underline">
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="mt-4 space-y-3">
            {[1, 2, 3].map((i) => <div key={i} className="h-16 animate-pulse rounded-xl bg-civic-50" />)}
          </div>
        ) : recent.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No complaints yet"
              description="You haven't reported any civic issues. Start by reporting your first issue."
              action={<Link to="/report" className="btn-accent">Report an Issue</Link>}
            />
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-civic-100 text-xs uppercase tracking-wide text-civic-400">
                  <th className="pb-3 font-medium">Complaint ID</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Priority</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {recent.map((c) => (
                  <tr key={c._id} className="border-b border-civic-50 last:border-0">
                    <td className="py-3 font-medium text-civic-800">{c.complaintId}</td>
                    <td className="py-3 text-civic-600">{c.category}</td>
                    <td className="py-3 text-civic-500">{formatDate(c.createdAt)}</td>
                    <td className="py-3"><PriorityBadge priority={c.priority} /></td>
                    <td className="py-3"><StatusBadge status={c.status} /></td>
                    <td className="py-3 text-right">
                      <Link to={`/track/${c.complaintId}`} className="text-sm font-medium text-signal-600 hover:underline">
                        Track
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </CitizenLayout>
  );
};

export default CitizenDashboard;
