import { useEffect, useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import AdminLayout from '../../components/admin/AdminLayout.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import api from '../../api/axios.js';

const COLORS = ['#193F52', '#14b88a', '#0c9670', '#e89b1f', '#c53a27', '#4a8fa2', '#75aebd', '#0b785c'];
const STATUS_COLORS = { Pending: '#e89b1f', Verified: '#4a8fa2', Assigned: '#215a6d', 'In Progress': '#14b88a', Resolved: '#0c5f4a', Rejected: '#e14a34' };
const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/analytics').then(({ data }) => setAnalytics(data.analytics)).finally(() => setLoading(false));
  }, []);

  if (loading || !analytics) {
    return <AdminLayout><LoadingSpinner label="Crunching the numbers..." /></AdminLayout>;
  }

  const monthlyData = analytics.monthly.map((m) => ({
    label: `${MONTH_NAMES[m._id.month - 1]} ${m._id.year}`,
    count: m.count
  }));

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-civic-900">Analytics</h1>
      <p className="mt-1 text-sm text-civic-500">City-wide complaint trends and department performance.</p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="mb-4 text-sm font-semibold text-civic-900">Complaints by Category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={analytics.byCategory} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef5f7" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="_id" width={130} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#193F52" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="mb-4 text-sm font-semibold text-civic-900">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={analytics.byStatus} dataKey="count" nameKey="_id" cx="50%" cy="50%" outerRadius={95} label>
                {analytics.byStatus.map((entry) => (
                  <Cell key={entry._id} fill={STATUS_COLORS[entry._id] || '#75aebd'} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="mb-4 text-sm font-semibold text-civic-900">Complaints Over Time</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef5f7" />
              <XAxis dataKey="label" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#14b88a" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="mb-4 text-sm font-semibold text-civic-900">Priority Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={analytics.byPriority} dataKey="count" nameKey="_id" cx="50%" cy="50%" outerRadius={95} label>
                {analytics.byPriority.map((entry, i) => (
                  <Cell key={entry._id} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="mb-4 text-sm font-semibold text-civic-900">Complaints by Ward</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={analytics.byWard}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef5f7" />
              <XAxis dataKey="_id" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#0c9670" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="mb-4 text-sm font-semibold text-civic-900">Department Performance</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={analytics.byDepartment}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef5f7" />
              <XAxis dataKey="_id" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" fill="#75aebd" name="Total" radius={[6, 6, 0, 0]} />
              <Bar dataKey="resolved" fill="#14b88a" name="Resolved" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminAnalytics;
