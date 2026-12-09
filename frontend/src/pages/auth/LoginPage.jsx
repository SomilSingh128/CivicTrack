import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';

const LoginPage = () => {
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
      if (user.role === 'admin') {
        showToast('Logged in. Redirecting to citizen dashboard is not available for admin accounts.', 'info');
        navigate('/admin/dashboard');
      } else {
        showToast(`Welcome back, ${user.name.split(' ')[0]}!`, 'success');
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-civic-50 px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-civic-700 text-white">
            <Building2 size={20} />
          </span>
          <span className="font-display text-xl font-semibold text-civic-900">
            Civic<span className="text-signal-600">Track</span>
          </span>
        </Link>

        <div className="card">
          <h1 className="text-xl font-semibold text-civic-900">Citizen Login</h1>
          <p className="mt-1 text-sm text-civic-500">Log in to report and track your civic complaints.</p>

          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-coral-600">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="label-text">Email address</label>
              <div className="relative">
                <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-civic-300" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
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

            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? 'Logging in...' : 'Login'} {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-civic-500">
            New here?{' '}
            <Link to="/register" className="font-semibold text-signal-600 hover:underline">Create an account</Link>
          </p>
        </div>

        <div className="mt-4 rounded-2xl border border-civic-100 bg-white/60 p-4 text-center text-xs text-civic-400">
          Demo citizen login: <span className="font-medium text-civic-600">aarav@example.com</span> / <span className="font-medium text-civic-600">citizen123</span>
        </div>

        <p className="mt-4 text-center text-sm text-civic-400">
          Municipal staff?{' '}
          <Link to="/admin/login" className="font-medium text-civic-600 hover:underline">Admin login</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
