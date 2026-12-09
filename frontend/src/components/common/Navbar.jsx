import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Building2, Menu, X, FileSearch } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';

const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' }
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-civic-100 bg-civic-50/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-civic-700 text-white">
            <Building2 size={18} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-civic-900">
            Civic<span className="text-signal-600">Track</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm font-medium text-civic-600 transition hover:text-civic-900">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button onClick={() => navigate('/track')} className="inline-flex items-center gap-1.5 text-sm font-medium text-civic-600 hover:text-civic-900">
            <FileSearch size={16} /> Track Complaint
          </button>
          {user ? (
            <Link to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} className="btn-primary">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">Login</Link>
              <Link to="/register" className="btn-primary">Register</Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-civic-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setOpen(false)} className="text-sm font-medium text-civic-700">
                {link.label}
              </a>
            ))}
            <Link to="/track" onClick={() => setOpen(false)} className="text-sm font-medium text-civic-700">Track Complaint</Link>
            <div className="mt-2 flex gap-3">
              {user ? (
                <Link to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} className="btn-primary w-full">Dashboard</Link>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary w-full">Login</Link>
                  <Link to="/register" className="btn-primary w-full">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
