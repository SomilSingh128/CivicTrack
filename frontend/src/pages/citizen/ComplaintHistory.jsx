import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, XCircle } from 'lucide-react';
import CitizenLayout from '../../components/citizen/CitizenLayout.jsx';
import { StatusBadge, PriorityBadge } from '../../components/common/Badges.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';
import { CardSkeleton } from '../../components/common/Skeleton.jsx';
import api from '../../api/axios.js';
import { useToast } from '../../context/ToastContext.jsx';
import { STATUS_LIST, CATEGORIES, formatDate } from '../../utils/constants.js';

const FILTERS = ['All', ...STATUS_LIST];

const ComplaintHistory = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('All');
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [cancelTarget, setCancelTarget] = useState(null);
  const { showToast } = useToast();

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/complaints', { params: { status, category, search, sort } });
      setComplaints(data.complaints);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(load, 300);
    return () => clearTimeout(timeout);
  }, [status, category, search, sort]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCancel = async () => {
    try {
      await api.delete(`/complaints/${cancelTarget._id}`);
      showToast('Complaint cancelled.', 'success');
      setCancelTarget(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to cancel complaint.', 'error');
    }
  };

  return (
    <CitizenLayout>
      <h1 className="text-2xl font-bold text-civic-900">My Complaints</h1>
      <p className="mt-1 text-sm text-civic-500">View, search, and filter all your reported issues.</p>

      <div className="card mt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-civic-300" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by complaint ID or title..."
              className="input-field pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={15} className="text-civic-400" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field w-auto">
              <option value="All">All Categories</option>
              {CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-field w-auto">
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="priority">By priority</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setStatus(f)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                status === f ? 'bg-civic-700 text-white' : 'bg-civic-50 text-civic-600 hover:bg-civic-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => <CardSkeleton key={i} />)}
          </div>
        ) : complaints.length === 0 ? (
          <EmptyState
            title="No complaints found"
            description="Try adjusting your filters, or report a new civic issue."
            action={<Link to="/report" className="btn-accent">Report an Issue</Link>}
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {complaints.map((c) => (
              <div key={c._id} className="card flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <span className="font-display text-sm font-bold text-civic-900">{c.complaintId}</span>
                  <StatusBadge status={c.status} />
                </div>
                <p className="line-clamp-2 text-sm font-medium text-civic-800">{c.title}</p>
                <p className="text-xs text-civic-400">{c.category} · {formatDate(c.createdAt)}</p>
                <div className="flex items-center justify-between pt-1">
                  <PriorityBadge priority={c.priority} />
                  <div className="flex items-center gap-3">
                    {c.status === 'Pending' && (
                      <button
                        onClick={() => setCancelTarget(c)}
                        className="flex items-center gap-1 text-xs font-medium text-coral-500 hover:underline"
                      >
                        <XCircle size={13} /> Cancel
                      </button>
                    )}
                    <Link to={`/track/${c.complaintId}`} className="text-xs font-semibold text-signal-600 hover:underline">
                      View details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title="Cancel this complaint?"
        description={`This will permanently cancel complaint ${cancelTarget?.complaintId}. This action cannot be undone.`}
        confirmLabel="Cancel Complaint"
        danger
        onConfirm={handleCancel}
        onCancel={() => setCancelTarget(null)}
      />
    </CitizenLayout>
  );
};

export default ComplaintHistory;
