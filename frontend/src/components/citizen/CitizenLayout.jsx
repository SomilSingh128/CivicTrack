import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Building2, LayoutDashboard, FilePlus2, ListChecks, UserRound, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import NotificationBell from '../common/NotificationBell.jsx';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/report', label: 'Report Issue', icon: FilePlus2 },
  { to: '/complaints', label: 'My Complaints', icon: ListChecks },
  { to: '/profile', label: 'Profile', icon: UserRound }
];

const CitizenLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-civic-50">
      <header className="sticky top-0 z-30 border-b border-civic-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/dashboard" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-civic-700 text-white">
              <Building2 size={18} />
            </span>
            <span className="font-display text-lg font-semibold text-civic-900">
              Civic<span className="text-signal-600">Track</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive ? 'bg-civic-700 text-white' : 'text-civic-600 hover:bg-civic-50'
                  }`
                }
              >
                <item.icon size={15} /> {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <NotificationBell />
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-signal-100 text-sm font-semibold text-signal-700">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <span className="text-sm font-medium text-civic-700">{user?.name?.split(' ')[0]}</span>
            </div>
            <button
              onClick={handleLogout}
              aria-label="Logout"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-civic-100 text-civic-500 hover:bg-red-50 hover:text-coral-500"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>

        <nav className="flex items-center gap-1 overflow-x-auto border-t border-civic-100 px-4 py-2 md:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
                  isActive ? 'bg-civic-700 text-white' : 'text-civic-600 bg-civic-50'
                }`
              }
            >
              <item.icon size={13} /> {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
};

export default CitizenLayout;
