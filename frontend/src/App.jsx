import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';

import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import AdminLoginPage from './pages/auth/AdminLoginPage.jsx';

import CitizenDashboard from './pages/citizen/CitizenDashboard.jsx';
import ReportComplaint from './pages/citizen/ReportComplaint.jsx';
import ComplaintSuccess from './pages/citizen/ComplaintSuccess.jsx';
import ComplaintHistory from './pages/citizen/ComplaintHistory.jsx';
import TrackComplaint from './pages/citizen/TrackComplaint.jsx';
import ProfilePage from './pages/citizen/ProfilePage.jsx';

import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminComplaints from './pages/admin/AdminComplaints.jsx';
import AdminComplaintDetail from './pages/admin/AdminComplaintDetail.jsx';
import AdminMapView from './pages/admin/AdminMapView.jsx';
import AdminDepartments from './pages/admin/AdminDepartments.jsx';
import AdminOfficers from './pages/admin/AdminOfficers.jsx';
import AdminCitizens from './pages/admin/AdminCitizens.jsx';
import AdminAnalytics from './pages/admin/AdminAnalytics.jsx';
import AdminSettings from './pages/admin/AdminSettings.jsx';

import NotFoundPage from './pages/common/NotFoundPage.jsx';
import UnauthorizedPage from './pages/common/UnauthorizedPage.jsx';

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/track" element={<TrackComplaint />} />
      <Route path="/track/:complaintId" element={<TrackComplaint />} />

      {/* Citizen portal */}
      <Route path="/dashboard" element={<ProtectedRoute role="citizen"><CitizenDashboard /></ProtectedRoute>} />
      <Route path="/report" element={<ProtectedRoute role="citizen"><ReportComplaint /></ProtectedRoute>} />
      <Route path="/complaint-success/:complaintId" element={<ProtectedRoute role="citizen"><ComplaintSuccess /></ProtectedRoute>} />
      <Route path="/complaints" element={<ProtectedRoute role="citizen"><ComplaintHistory /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute role="citizen"><ProfilePage /></ProtectedRoute>} />

      {/* Admin portal */}
      <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/complaints" element={<ProtectedRoute role="admin"><AdminComplaints /></ProtectedRoute>} />
      <Route path="/admin/complaints/:id" element={<ProtectedRoute role="admin"><AdminComplaintDetail /></ProtectedRoute>} />
      <Route path="/admin/map" element={<ProtectedRoute role="admin"><AdminMapView /></ProtectedRoute>} />
      <Route path="/admin/departments" element={<ProtectedRoute role="admin"><AdminDepartments /></ProtectedRoute>} />
      <Route path="/admin/officers" element={<ProtectedRoute role="admin"><AdminOfficers /></ProtectedRoute>} />
      <Route path="/admin/citizens" element={<ProtectedRoute role="admin"><AdminCitizens /></ProtectedRoute>} />
      <Route path="/admin/analytics" element={<ProtectedRoute role="admin"><AdminAnalytics /></ProtectedRoute>} />
      <Route path="/admin/settings" element={<ProtectedRoute role="admin"><AdminSettings /></ProtectedRoute>} />

      {/* Fallbacks */}
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
