import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, UserRound, Power } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';
import api from '../../api/axios.js';
import { useToast } from '../../context/ToastContext.jsx';

const emptyForm = { name: '', email: '', phone: '', department: '', ward: '' };

const AdminOfficers = () => {
  const [officers, setOfficers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  const load = async () => {
    setLoading(true);
    try {
      const [officersRes, deptRes] = await Promise.all([api.get('/officers'), api.get('/departments')]);
      setOfficers(officersRes.data.officers);
      setDepartments(deptRes.data.departments);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (o) => {
    setForm({ name: o.name, email: o.email, phone: o.phone, department: o.department?._id || '', ward: o.ward || '' });
    setEditingId(o._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/officers/${editingId}`, form);
        showToast('Officer updated.', 'success');
      } else {
        await api.post('/officers', form);
        showToast('Officer added.', 'success');
      }
      setShowForm(false);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save officer.', 'error');
    }
  };

  const toggleStatus = async (o) => {
    try {
      await api.put(`/officers/${o._id}`, { status: o.status === 'active' ? 'inactive' : 'active' });
      showToast(`Officer ${o.status === 'active' ? 'deactivated' : 'activated'}.`, 'success');
      load();
    } catch (err) {
      showToast('Failed to update officer status.', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/officers/${deleteTarget._id}`);
      showToast('Officer removed.', 'success');
      setDeleteTarget(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to remove officer.', 'error');
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-civic-900">Officers</h1>
          <p className="mt-1 text-sm text-civic-500">Manage field officers and their department assignments.</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> Add Officer</button>
      </div>

      <div className="card mt-6">
        {loading ? (
          <p className="text-sm text-civic-400">Loading...</p>
        ) : officers.length === 0 ? (
          <EmptyState title="No officers added yet" action={<button onClick={openCreate} className="btn-accent">Add Officer</button>} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr className="border-b border-civic-100 text-xs uppercase tracking-wide text-civic-400">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Contact</th>
                  <th className="pb-3 font-medium">Department</th>
                  <th className="pb-3 font-medium">Ward</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Assigned</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {officers.map((o) => (
                  <tr key={o._id} className="border-b border-civic-50 last:border-0">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-civic-100 text-civic-600"><UserRound size={14} /></span>
                        <span className="font-medium text-civic-800">{o.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-civic-500">{o.email}<br /><span className="text-xs">{o.phone}</span></td>
                    <td className="py-3 text-civic-600">{o.department?.name}</td>
                    <td className="py-3 text-civic-500">{o.ward || '—'}</td>
                    <td className="py-3">
                      <span className={`badge ${o.status === 'active' ? 'bg-signal-50 text-signal-700 border border-signal-200' : 'bg-civic-50 text-civic-400 border border-civic-200'}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3 text-civic-500">{o.assignedComplaints?.length || 0}</td>
                    <td className="py-3">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => toggleStatus(o)} className="text-civic-400 hover:text-civic-700" aria-label="Toggle status"><Power size={15} /></button>
                        <button onClick={() => openEdit(o)} className="text-civic-400 hover:text-civic-700"><Pencil size={15} /></button>
                        <button onClick={() => setDeleteTarget(o)} className="text-civic-400 hover:text-coral-500"><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-civic-900/40 p-4">
          <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-cardHover">
            <h3 className="text-lg font-semibold text-civic-900">{editingId ? 'Edit Officer' : 'Add Officer'}</h3>
            <div className="mt-4 space-y-3">
              <div>
                <label className="label-text">Full name</label>
                <input required className="input-field" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-text">Email</label>
                  <input required type="email" className="input-field" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
                </div>
                <div>
                  <label className="label-text">Phone</label>
                  <input required className="input-field" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-text">Department</label>
                  <select required className="input-field" value={form.department} onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}>
                    <option value="">Select</option>
                    {departments.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label-text">Ward</label>
                  <input className="input-field" value={form.ward} onChange={(e) => setForm((f) => ({ ...f, ward: e.target.value }))} />
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary">{editingId ? 'Save Changes' : 'Add Officer'}</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Remove this officer?"
        description={`"${deleteTarget?.name}" will be permanently removed from the system.`}
        confirmLabel="Remove"
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
};

export default AdminOfficers;
