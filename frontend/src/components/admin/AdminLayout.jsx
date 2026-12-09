import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Building2, LayoutDashboard, ListChecks, MapPinned, Landmark,
  Users, UserRound, BarChart3, Settings, LogOut, Menu, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import NotificationBell from '../common/NotificationBell.jsx';

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/complaints', label: 'Complaints', icon: ListChecks },
  { to: '/admin/map', label: 'Map View', icon: MapPinned },
  { to: '/admin/departments', label: 'Departments', icon: Landmark },
  { to: '/admin/officers', label: 'Officers', icon: UserRound },
  { to: '/admin/citizens', label: 'Citizens', icon: Users },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings }
];

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <Link to="/admin/dashboard" className="flex items-center gap-2 px-5 py-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-signal-500 text-white">
          <Building2 size={18} />
        </span>
        <span className="font-display text-lg font-semibold text-white">
          Civic<span className="text-signal-400">Track</span>
        </span>
      </Link>
      <p className="px-5 pb-4 text-xs font-medium uppercase tracking-wider text-civic-400">Municipal Admin</p>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive ? 'bg-signal-500 text-white' : 'text-civic-200 hover:bg-civic-800'
              }`
            }
          >
            <item.icon size={17} /> {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-civic-800 p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-civic-200 transition hover:bg-red-500/10 hover:text-coral-400"
        >
          <LogOut size={17} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-civic-50 md:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 bg-civic-900 md:block">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-civic-900/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-64 bg-civic-900">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-4 text-civic-300"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      <div className="flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-civic-100 bg-white px-4 py-3 sm:px-6">
          <button onClick={() => setSidebarOpen(true)} className="text-civic-600 md:hidden" aria-label="Open menu">
            <Menu size={22} />
          </button>
          <h1 className="hidden text-sm font-medium text-civic-400 md:block">Municipal Admin Portal</h1>
          <div className="flex items-center gap-3">
            <NotificationBell />
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-civic-700 text-sm font-semibold text-white">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <span className="hidden text-sm font-medium text-civic-700 sm:block">{user?.name}</span>
            </div>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
