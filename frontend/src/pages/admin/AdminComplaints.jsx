import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout.jsx';
import { StatusBadge, PriorityBadge } from '../../components/common/Badges.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { CardSkeleton } from '../../components/common/Skeleton.jsx';
import api from '../../api/axios.js';
import { STATUS_LIST, PRIORITY_LIST, CATEGORIES, formatDate } from '../../utils/constants.js';

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: 'All', category: 'All', priority: 'All', department: 'All', search: '', sort: 'newest' });

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/complaints', { params: filters });
      setComplaints(data.complaints);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    api.get('/departments').then(({ data }) => setDepartments(data.departments));
  }, []);

  useEffect(() => {
    const timeout = setTimeout(load, 300);
    return () => clearTimeout(timeout);
  }, [filters]); // eslint-disable-line react-hooks/exhaustive-deps

  const update = (key) => (e) => setFilters((f) => ({ ...f, [key]: e.target.value }));

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-civic-900">Complaints</h1>
      <p className="mt-1 text-sm text-civic-500">Search, filter, and manage all citizen-reported complaints.</p>

      <div className="card mt-6">
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-civic-300" />
          <input
            value={filters.search}
            onChange={update('search')}
            placeholder="Search by complaint ID, title, citizen name or location..."
            className="input-field pl-10"
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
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
          <select value={filters.department} onChange={update('department')} className="input-field">
            <option value="All">All Departments</option>
            {departments.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
          </select>
          <select value={filters.sort} onChange={update('sort')} className="input-field">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="priority">By priority</option>
          </select>
        </div>
      </div>

      <div className="card mt-6">
        {loading ? (
          <div className="space-y-3">{[1, 2, 3, 4].map((i) => <CardSkeleton key={i} />)}</div>
        ) : complaints.length === 0 ? (
          <EmptyState title="No complaints match your filters" description="Try adjusting search terms or filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead>
                <tr className="border-b border-civic-100 text-xs uppercase tracking-wide text-civic-400">
                  <th className="pb-3 font-medium">Complaint ID</th>
                  <th className="pb-3 font-medium">Citizen</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Priority</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Department</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c) => (
                  <tr key={c._id} className="border-b border-civic-50 last:border-0 hover:bg-civic-50/50">
                    <td className="py-3 font-medium text-civic-800">{c.complaintId}</td>
                    <td className="py-3 text-civic-600">{c.citizen?.name}</td>
                    <td className="py-3 text-civic-600">{c.category}</td>
                    <td className="py-3 text-civic-500">{formatDate(c.createdAt)}</td>
                    <td className="py-3"><PriorityBadge priority={c.priority} /></td>
                    <td className="py-3"><StatusBadge status={c.status} /></td>
                    <td className="py-3 text-civic-500">{c.department?.name || '—'}</td>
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

export default AdminComplaints;
