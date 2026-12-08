import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import {
  ArrowLeft, MapPin, Calendar, Tag, UserRound, Building2 as BuildingIcon,
  StickyNote, CheckCircle2, XCircle, Send
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import ComplaintTimeline from '../../components/citizen/ComplaintTimeline.jsx';
import { StatusBadge, PriorityBadge } from '../../components/common/Badges.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';
import api from '../../api/axios.js';
import { useToast } from '../../context/ToastContext.jsx';
import { STATUS_LIST, PRIORITY_LIST, formatDateTime } from '../../utils/constants.js';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

const AdminComplaintDetail = () => {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [noteText, setNoteText] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [showReject, setShowReject] = useState(false);
  const { showToast } = useToast();

  const load = async () => {
    setLoading(true);
    try {
      const [complaintRes, deptRes, officerRes] = await Promise.all([
        api.get(`/complaints/${id}`),
        api.get('/departments'),
        api.get('/officers')
      ]);
      setComplaint(complaintRes.data.complaint);
      setDepartments(deptRes.data.departments);
      setOfficers(officerRes.data.officers);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleStatusChange = async (status) => {
    try {
      await api.put(`/admin/complaints/${id}/status`, { status });
      showToast(`Status updated to "${status}".`, 'success');
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update status.', 'error');
    }
  };

  const handlePriorityChange = async (priority) => {
    try {
      await api.put(`/admin/complaints/${id}/priority`, { priority });
      showToast('Priority updated.', 'success');
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update priority.', 'error');
    }
  };

  const handleAssign = async (field, value) => {
    try {
      await api.put(`/admin/complaints/${id}/assign`, { [field]: value });
      showToast('Assignment updated.', 'success');
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to assign.', 'error');
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    try {
      await api.post(`/admin/complaints/${id}/notes`, { note: noteText });
      setNoteText('');
      showToast('Internal note added.', 'success');
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add note.', 'error');
    }
  };

  const handleResolve = async () => {
    try {
      await api.put(`/admin/complaints/${id}/resolve`, {});
      showToast('Complaint marked as resolved.', 'success');
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to resolve complaint.', 'error');
    }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      showToast('Please provide a rejection reason.', 'error');
      return;
    }
    try {
      await api.put(`/admin/complaints/${id}/reject`, { reason: rejectReason });
      showToast('Complaint rejected.', 'success');
      setShowReject(false);
      setRejectReason('');
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to reject complaint.', 'error');
    }
  };

  if (loading || !complaint) {
    return <AdminLayout><LoadingSpinner label="Loading complaint..." /></AdminLayout>;
  }

  const officersInDept = officers.filter((o) => !complaint.department || String(o.department?._id) === String(complaint.department?._id) || !complaint.department);

  return (
    <AdminLayout>
      <Link to="/admin/complaints" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-civic-500 hover:text-civic-800">
        <ArrowLeft size={15} /> Back to complaints
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-civic-100 pb-4">
              <div>
                <p className="font-display text-lg font-bold text-civic-900">{complaint.complaintId}</p>
                <p className="text-sm text-civic-500">{complaint.title}</p>
              </div>
              <div className="flex gap-2">
                <StatusBadge status={complaint.status} />
                <PriorityBadge priority={complaint.priority} />
              </div>
            </div>

            <p className="mt-4 text-sm text-civic-600">{complaint.description}</p>

            <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div className="flex items-center gap-2 text-civic-600"><Tag size={15} className="text-civic-400" /> {complaint.category}</div>
              <div className="flex items-center gap-2 text-civic-600"><Calendar size={15} className="text-civic-400" /> {formatDateTime(complaint.createdAt)}</div>
              <div className="flex items-center gap-2 text-civic-600"><MapPin size={15} className="text-civic-400" /> {complaint.address}</div>
              <div className="flex items-center gap-2 text-civic-600"><UserRound size={15} className="text-civic-400" /> {complaint.citizen?.name} ({complaint.citizen?.mobile})</div>
            </div>

            {complaint.images?.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-medium text-civic-400">Attached photos</p>
                <div className="flex flex-wrap gap-2">
                  {complaint.images.map((img, i) => (
                    <img key={i} src={img.url} alt={`Complaint evidence ${i + 1}`} className="h-24 w-24 rounded-lg object-cover" />
                  ))}
                </div>
              </div>
            )}

            {complaint.latitude && complaint.longitude && (
              <div className="mt-4 h-56 overflow-hidden rounded-xl border border-civic-100">
                <MapContainer center={[complaint.latitude, complaint.longitude]} zoom={16} style={{ height: '100%', width: '100%' }}>
                  <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker position={[complaint.latitude, complaint.longitude]} />
                </MapContainer>
              </div>
            )}

            {complaint.rejectionReason && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-coral-700">
                <strong>Rejection reason:</strong> {complaint.rejectionReason}
              </div>
            )}
          </div>

          <div className="card">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-civic-900">
              <StickyNote size={16} /> Internal Notes
            </h3>
            <div className="space-y-2">
              {complaint.internalNotes?.length === 0 && <p className="text-sm text-civic-400">No internal notes yet.</p>}
              {complaint.internalNotes?.map((n, i) => (
                <div key={i} className="rounded-xl bg-civic-50 p-3 text-sm">
                  <p className="text-civic-700">{n.note}</p>
                  <p className="mt-1 text-xs text-civic-400">{formatDateTime(n.date)}</p>
                </div>
              ))}
            </div>
            <form onSubmit={handleAddNote} className="mt-3 flex gap-2">
              <input
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add an internal note (not visible to citizen)..."
                className="input-field"
              />
              <button type="submit" className="btn-secondary shrink-0"><Send size={14} /></button>
            </form>
          </div>

          <div className="card">
            <h3 className="mb-4 text-sm font-semibold text-civic-900">Status Timeline</h3>
            <ComplaintTimeline complaint={complaint} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="mb-3 text-sm font-semibold text-civic-900">Change Status</h3>
            <div className="flex flex-wrap gap-2">
              {STATUS_LIST.filter((s) => s !== 'Rejected').map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(s)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    complaint.status === s ? 'bg-civic-700 text-white' : 'bg-civic-50 text-civic-600 hover:bg-civic-100'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="mb-3 text-sm font-semibold text-civic-900">Priority</h3>
            <div className="flex flex-wrap gap-2">
              {PRIORITY_LIST.map((p) => (
                <button
                  key={p}
                  onClick={() => handlePriorityChange(p)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    complaint.priority === p ? 'bg-coral-500 text-white' : 'bg-civic-50 text-civic-600 hover:bg-civic-100'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-civic-900">
              <BuildingIcon size={15} /> Assign Department
            </h3>
            <select
              className="input-field"
              value={complaint.department?._id || ''}
              onChange={(e) => handleAssign('departmentId', e.target.value)}
            >
              <option value="">Select department</option>
              {departments.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
            </select>

            <h3 className="mb-3 mt-4 flex items-center gap-2 text-sm font-semibold text-civic-900">
              <UserRound size={15} /> Assign Officer
            </h3>
            <select
              className="input-field"
              value={complaint.officer?._id || ''}
              onChange={(e) => handleAssign('officerId', e.target.value)}
            >
              <option value="">Select officer</option>
              {officersInDept.map((o) => <option key={o._id} value={o._id}>{o.name} — {o.department?.name}</option>)}
            </select>
          </div>

          <div className="card space-y-2">
            <h3 className="text-sm font-semibold text-civic-900">Quick Actions</h3>
            <button
              onClick={handleResolve}
              disabled={complaint.status === 'Resolved'}
              className="btn-accent w-full disabled:opacity-40"
            >
              <CheckCircle2 size={16} /> Mark Resolved
            </button>
            <button
              onClick={() => setShowReject(true)}
              disabled={complaint.status === 'Rejected'}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-coral-600 transition hover:bg-red-100 disabled:opacity-40"
            >
              <XCircle size={16} /> Reject Complaint
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={showReject}
        title="Reject this complaint"
        description={
          <textarea
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            rows={3}
            placeholder="Provide a reason for rejection..."
            className="input-field mt-2 resize-none"
          />
        }
        confirmLabel="Reject"
        danger
        onConfirm={handleReject}
        onCancel={() => setShowReject(false)}
      />
    </AdminLayout>
  );
};

export default AdminComplaintDetail;
