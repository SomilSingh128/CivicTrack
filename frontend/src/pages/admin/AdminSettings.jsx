import { useState } from 'react';
import { Settings, KeyRound } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../api/axios.js';

const AdminSettings = () => {
  const { user, updateUserInStorage } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState(user?.name || '');
  const [mobile, setMobile] = useState(user?.mobile || '');
  const [saving, setSaving] = useState(false);

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwSaving, setPwSaving] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/auth/profile', { name, mobile });
      updateUserInStorage(data.user);
      showToast('Profile updated.', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update profile.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      showToast('New passwords do not match.', 'error');
      return;
    }
    setPwSaving(true);
    try {
      await api.put('/auth/change-password', pwForm);
      showToast('Password changed successfully.', 'success');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to change password.', 'error');
    } finally {
      setPwSaving(false);
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-civic-900">Settings</h1>
      <p className="mt-1 text-sm text-civic-500">Manage your admin account.</p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form onSubmit={handleProfileSave} className="card space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-civic-700 text-white"><Settings size={18} /></span>
            <div>
              <h2 className="text-sm font-semibold text-civic-900">Admin Profile</h2>
              <p className="text-xs text-civic-400">{user?.email}</p>
            </div>
          </div>
          <div>
            <label className="label-text">Full name</label>
            <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="label-text">Mobile</label>
            <input className="input-field" value={mobile} onChange={(e) => setMobile(e.target.value)} />
          </div>
          <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save Changes'}</button>
        </form>

        <form onSubmit={handlePasswordChange} className="card space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-civic-100 text-civic-700"><KeyRound size={18} /></span>
            <h2 className="text-sm font-semibold text-civic-900">Change Password</h2>
          </div>
          <div>
            <label className="label-text">Current password</label>
            <input type="password" className="input-field" value={pwForm.currentPassword} onChange={(e) => setPwForm((f) => ({ ...f, currentPassword: e.target.value }))} />
          </div>
          <div>
            <label className="label-text">New password</label>
            <input type="password" className="input-field" value={pwForm.newPassword} onChange={(e) => setPwForm((f) => ({ ...f, newPassword: e.target.value }))} />
          </div>
          <div>
            <label className="label-text">Confirm new password</label>
            <input type="password" className="input-field" value={pwForm.confirmPassword} onChange={(e) => setPwForm((f) => ({ ...f, confirmPassword: e.target.value }))} />
          </div>
          <button type="submit" disabled={pwSaving} className="btn-secondary">{pwSaving ? 'Updating...' : 'Update Password'}</button>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
