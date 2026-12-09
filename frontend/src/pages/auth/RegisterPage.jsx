import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';

const initialForm = {
  name: '', email: '', mobile: '', password: '', confirmPassword: '', city: '', ward: '', address: ''
};

const RegisterPage = () => {
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address';
    if (!/^\d{10}$/.test(form.mobile)) errs.mobile = 'Enter a valid 10-digit mobile number';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.ward.trim()) errs.ward = 'Ward is required';
    if (!form.address.trim()) errs.address = 'Address is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await register(form);
      showToast(`Welcome to  CivicTrack, ${user.name.split(' ')[0]}!`, 'success');
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Aarav Sharma' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
    { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '9876543210' },
    { name: 'city', label: 'City', type: 'text', placeholder: 'Pune' },
    { name: 'ward', label: 'Ward', type: 'text', placeholder: 'Ward 3' }
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-civic-50 px-4 py-12">
      <div className="w-full max-w-lg">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-civic-700 text-white">
            <Building2 size={20} />
          </span>
          <span className="font-display text-xl font-semibold text-civic-900">
            Civic<span className="text-signal-600">Track</span>
          </span>
        </Link>

        <div className="card">
          <h1 className="text-xl font-semibold text-civic-900">Create Citizen Account</h1>
          <p className="mt-1 text-sm text-civic-500">Register to report and track civic complaints in your ward.</p>

          {serverError && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-coral-600">{serverError}</div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.name} className={f.name === 'name' ? 'sm:col-span-2' : ''}>
                  <label htmlFor={f.name} className="label-text">{f.label}</label>
                  <input
                    id={f.name}
                    type={f.type}
                    value={form[f.name]}
                    onChange={update(f.name)}
                    placeholder={f.placeholder}
                    className="input-field"
                  />
                  {errors[f.name] && <p className="mt-1 text-xs text-coral-500">{errors[f.name]}</p>}
                </div>
              ))}
            </div>

            <div>
              <label htmlFor="address" className="label-text">Address</label>
              <textarea
                id="address"
                rows={2}
                value={form.address}
                onChange={update('address')}
                placeholder="House / street / landmark"
                className="input-field resize-none"
              />
              {errors.address && <p className="mt-1 text-xs text-coral-500">{errors.address}</p>}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="password" className="label-text">Password</label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={update('password')}
                    placeholder="••••••••"
                    className="input-field pr-10"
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
                {errors.password && <p className="mt-1 text-xs text-coral-500">{errors.password}</p>}
              </div>
              <div>
                <label htmlFor="confirmPassword" className="label-text">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={update('confirmPassword')}
                  placeholder="••••••••"
                  className="input-field"
                />
                {errors.confirmPassword && <p className="mt-1 text-xs text-coral-500">{errors.confirmPassword}</p>}
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? 'Creating account...' : 'Create Account'} {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-civic-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-signal-600 hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
