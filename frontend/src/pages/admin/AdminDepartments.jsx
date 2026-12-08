import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Landmark } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';
import api from '../../api/axios.js';
import { useToast } from '../../context/ToastContext.jsx';

const emptyForm = { name: '', description: '', categories: '' };

const AdminDepartments = () => {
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
      const { data } = await api.get('/departments');
      setDepartments(data.departments);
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

  const openEdit = (dept) => {
    setForm({ name: dept.name, description: dept.description, categories: dept.categories.join(', ') });
    setEditingId(dept._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, categories: form.categories.split(',').map((c) => c.trim()).filter(Boolean) };
    try {
      if (editingId) {
        await api.put(`/departments/${editingId}`, payload);
        showToast('Department updated.', 'success');
      } else {
        await api.post('/departments', payload);
        showToast('Department created.', 'success');
      }
      setShowForm(false);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save department.', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/departments/${deleteTarget._id}`);
      showToast('Department deleted.', 'success');
      setDeleteTarget(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete department.', 'error');
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-civic-900">Departments</h1>
          <p className="mt-1 text-sm text-civic-500">Manage municipal departments handling complaints.</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> Add Department</button>
      </div>

      <div className="mt-6">
        {loading ? (
          <p className="text-sm text-civic-400">Loading...</p>
        ) : departments.length === 0 ? (
          <EmptyState title="No departments yet" action={<button onClick={openCreate} className="btn-accent">Add Department</button>} />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((d) => (
              <div key={d._id} className="card">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-civic-700 text-white">
                    <Landmark size={18} />
                  </span>
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(d)} className="text-civic-400 hover:text-civic-700"><Pencil size={15} /></button>
                    <button onClick={() => setDeleteTarget(d)} className="text-civic-400 hover:text-coral-500"><Trash2 size={15} /></button>
                  </div>
                </div>
                <h3 className="mt-3 text-base font-semibold text-civic-900">{d.name}</h3>
                <p className="mt-1 text-sm text-civic-500">{d.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {d.categories.map((c) => (
                    <span key={c} className="rounded-full bg-civic-50 px-2.5 py-1 text-xs text-civic-600">{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-civic-900/40 p-4">
          <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-cardHover">
            <h3 className="text-lg font-semibold text-civic-900">{editingId ? 'Edit Department' : 'Add Department'}</h3>
            <div className="mt-4 space-y-3">
              <div>
                <label className="label-text">Department name</label>
                <input required className="input-field" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </div>
              <div>
                <label className="label-text">Description</label>
                <textarea rows={2} className="input-field resize-none" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              </div>
              <div>
                <label className="label-text">Handled categories (comma separated)</label>
                <input className="input-field" value={form.categories} onChange={(e) => setForm((f) => ({ ...f, categories: e.target.value }))} placeholder="Roads & Potholes, Traffic & Signals" />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary">{editingId ? 'Save Changes' : 'Create Department'}</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this department?"
        description={`"${deleteTarget?.name}" will be permanently removed. Complaints already assigned to it will keep the reference.`}
        confirmLabel="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
};

export default AdminDepartments;
