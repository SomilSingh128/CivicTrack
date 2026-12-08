import { useEffect, useRef, useState } from 'react';
import { Bell } from 'lucide-react';
import api from '../../api/axios.js';
import { formatDateTime } from '../../utils/constants.js';

const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const ref = useRef(null);

  const load = async () => {
    try {
      const { data } = await api.get('/notifications');
      setNotifications(data.notifications);
      setUnreadCount(data.unreadCount);
    } catch (err) {
      // silent fail - non-critical widget
    }
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAllRead = async () => {
    await api.put('/notifications/read-all');
    load();
  };

  const markOneRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    load();
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-civic-100 bg-white text-civic-600 hover:bg-civic-50"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-coral-500 text-[10px] font-bold text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-40 mt-2 w-80 rounded-2xl border border-civic-100 bg-white p-2 shadow-cardHover">
          <div className="flex items-center justify-between px-3 py-2">
            <h4 className="text-sm font-semibold text-civic-800">Notifications</h4>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-xs font-medium text-signal-600 hover:underline">
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-civic-400">No notifications yet.</p>
            ) : (
              notifications.map((n) => (
                <button
                  key={n._id}
                  onClick={() => markOneRead(n._id)}
                  className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-civic-50 ${
                    !n.isRead ? 'bg-signal-50/60' : ''
                  }`}
                >
                  <p className={`${!n.isRead ? 'font-medium text-civic-900' : 'text-civic-600'}`}>{n.message}</p>
                  <p className="mt-1 text-xs text-civic-400">{formatDateTime(n.createdAt)}</p>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
