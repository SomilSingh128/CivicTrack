import { useEffect, useState } from 'react';
import { UserRound, Save, KeyRound, Inbox, CheckCircle2, Clock } from 'lucide-react';
import CitizenLayout from '../../components/citizen/CitizenLayout.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../api/axios.js';

const ProfilePage = () => {
  const { user, updateUserInStorage } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', mobile: '', city: '', ward: '', address: '' });
  const [saving, setSaving] = useState(false);

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwSaving, setPwSaving] = useState(false);

  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', mobile: user.mobile || '', city: user.city || '', ward: user.ward || '', address: user.address || '' });
    }
    const loadStats = async () => {
      try {
        const { data } = await api.get('/complaints/stats/summary');
        setStats(data.stats);
      } catch (err) {
        // non-critical
      }
    };
    loadStats();
  }, [user]);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/auth/profile', form);
      updateUserInStorage(data.user);
      showToast('Profile updated successfully.', 'success');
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
    <CitizenLayout>
      <h1 className="text-2xl font-bold text-civic-900">My Profile</h1>
      <p className="mt-1 text-sm text-civic-500">Manage your account details and view your complaint statistics.</p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <form onSubmit={handleProfileSave} className="card space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-civic-700 text-white">
                <UserRound size={18} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-civic-900">Personal Information</h2>
                <p className="text-xs text-civic-400">{user?.email} (cannot be changed)</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="label-text" htmlFor="name">Full name</label>
                <input id="name" className="input-field" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </div>
              <div>
                <label className="label-text" htmlFor="mobile">Mobile number</label>
                <input id="mobile" className="input-field" value={form.mobile} onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value }))} />
              </div>
              <div>
                <label className="label-text" htmlFor="city">City</label>
                <input id="city" className="input-field" value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} />
              </div>
              <div>
                <label className="label-text" htmlFor="ward">Ward</label>
                <input id="ward" className="input-field" value={form.ward} onChange={(e) => setForm((f) => ({ ...f, ward: e.target.value }))} />
              </div>
            </div>
            <div>
              <label className="label-text" htmlFor="address">Address</label>
              <textarea id="address" rows={2} className="input-field resize-none" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
            </div>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : 'Save Changes'} <Save size={15} />
            </button>
          </form>

          <form onSubmit={handlePasswordChange} className="card space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-civic-100 text-civic-700">
                <KeyRound size={18} />
              </span>
              <h2 className="text-sm font-semibold text-civic-900">Change Password</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="label-text" htmlFor="currentPassword">Current password</label>
                <input id="currentPassword" type="password" className="input-field" value={pwForm.currentPassword} onChange={(e) => setPwForm((f) => ({ ...f, currentPassword: e.target.value }))} />
              </div>
              <div>
                <label className="label-text" htmlFor="newPassword">New password</label>
                <input id="newPassword" type="password" className="input-field" value={pwForm.newPassword} onChange={(e) => setPwForm((f) => ({ ...f, newPassword: e.target.value }))} />
              </div>
              <div>
                <label className="label-text" htmlFor="confirmPassword">Confirm new password</label>
                <input id="confirmPassword" type="password" className="input-field" value={pwForm.confirmPassword} onChange={(e) => setPwForm((f) => ({ ...f, confirmPassword: e.target.value }))} />
              </div>
            </div>
            <button type="submit" disabled={pwSaving} className="btn-secondary">
              {pwSaving ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>

        <div className="card h-fit">
          <h2 className="text-sm font-semibold text-civic-900">Complaint Statistics</h2>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-civic-50 px-4 py-3">
              <span className="flex items-center gap-2 text-sm text-civic-600"><Inbox size={15} /> Total</span>
              <span className="font-semibold text-civic-900">{stats?.total ?? '-'}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-amber-50 px-4 py-3">
              <span className="flex items-center gap-2 text-sm text-amber-700"><Clock size={15} /> Pending</span>
              <span className="font-semibold text-amber-700">{stats?.pending ?? '-'}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-signal-50 px-4 py-3">
              <span className="flex items-center gap-2 text-sm text-signal-700"><CheckCircle2 size={15} /> Resolved</span>
              <span className="font-semibold text-signal-700">{stats?.resolved ?? '-'}</span>
            </div>
          </div>
        </div>
      </div>
    </CitizenLayout>
  );
};

export default ProfilePage;
