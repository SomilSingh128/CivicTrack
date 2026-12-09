import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      if (user.role !== 'admin') {
        setError('This account does not have admin access.');
        setLoading(false);
        return;
      }
      showToast(`Welcome back, ${user.name}`, 'success');
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-civic-900 px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-signal-500 text-white">
            <ShieldCheck size={20} />
          </span>
          <span className="font-display text-xl font-semibold text-white">
            Civic<span className="text-signal-400">Track</span> Admin
          </span>
        </Link>

        <div className="rounded-2xl bg-white p-6 shadow-cardHover sm:p-8">
          <h1 className="text-xl font-semibold text-civic-900">Municipal Admin Login</h1>
          <p className="mt-1 text-sm text-civic-500">Restricted access for authorized municipal staff only.</p>

          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-coral-600">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="label-text">Admin email</label>
              <div className="relative">
                <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-civic-300" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@smartcity.gov.in"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="label-text">Password</label>
              <div className="relative">
                <Lock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-civic-300" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-civic-400 hover:text-civic-700"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-accent w-full py-3">
              {loading ? 'Logging in...' : 'Login to Admin Portal'} {!loading && <ArrowRight size={16} />}
            </button>
          </form>
        </div>

        <div className="mt-4 rounded-2xl border border-civic-700 bg-civic-800/60 p-4 text-center text-xs text-civic-300">
          Demo admin login: <span className="font-medium text-white">admin@smartcity.gov.in</span> / <span className="font-medium text-white">admin123</span>
        </div>

        <p className="mt-4 text-center text-sm text-civic-400">
          Are you a citizen?{' '}
          <Link to="/login" className="font-medium text-civic-200 hover:underline">Go to citizen login</Link>
        </p>
      </div>
    </div>
  );
};

export default AdminLoginPage;
