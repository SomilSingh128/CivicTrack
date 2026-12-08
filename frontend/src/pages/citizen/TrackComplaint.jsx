import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, Calendar, Tag, Building2 as BuildingIcon, UserRound, ArrowLeft } from 'lucide-react';
import Navbar from '../../components/common/Navbar.jsx';
import Footer from '../../components/common/Footer.jsx';
import CitizenLayout from '../../components/citizen/CitizenLayout.jsx';
import ComplaintTimeline from '../../components/citizen/ComplaintTimeline.jsx';
import FeedbackForm from '../../components/citizen/FeedbackForm.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import { StatusBadge, PriorityBadge } from '../../components/common/Badges.jsx';
import api from '../../api/axios.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { formatDate } from '../../utils/constants.js';

const TrackComplaintContent = () => {
  const { complaintId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchValue, setSearchValue] = useState(complaintId || '');
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const fetchComplaint = async (id) => {
    if (!id) return;
    setLoading(true);
    setError('');
    setComplaint(null);
    try {
      const endpoint = user ? `/complaints/${id}` : `/track/${id}`;
      const { data } = await api.get(endpoint);
      setComplaint(data.complaint);
    } catch (err) {
      setError(err.response?.data?.message || 'Complaint not found. Please check the ID and try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (complaintId) fetchComplaint(complaintId);
  }, [complaintId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchValue.trim()) return;
    navigate(user ? `/track/${searchValue.trim()}` : `/track/${searchValue.trim()}`);
    fetchComplaint(searchValue.trim());
  };

  return (
    <div className={user ? '' : 'mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8'}>
      {!user && (
        <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-civic-500 hover:text-civic-800">
          <ArrowLeft size={15} /> Back to home
        </Link>
      )}

      <h1 className="text-2xl font-bold text-civic-900">Track Your Complaint</h1>
      <p className="mt-1 text-sm text-civic-500">Enter your complaint ID to see its current status and history.</p>

      <form onSubmit={handleSearch} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-civic-300" />
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="e.g. SC-2026-000123"
            className="input-field pl-10"
          />
        </div>
        <button type="submit" className="btn-primary">Track</button>
      </form>

      {loading && <LoadingSpinner label="Fetching complaint details..." />}

      {!loading && error && (
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-coral-600">{error}</div>
      )}

      {!loading && complaint && (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-civic-100 pb-4">
                <div>
                  <p className="font-display text-lg font-bold text-civic-900">{complaint.complaintId}</p>
                  <p className="text-sm text-civic-500">{complaint.title}</p>
                </div>
                <div className="flex gap-2">
                  <StatusBadge status={complaint.status} />
                  <PriorityBadge priority={complaint.priority} />
                </div>
              </div>

              <p className="mt-4 text-sm text-civic-600">{complaint.description}</p>

              <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2 text-civic-600"><Tag size={15} className="text-civic-400" /> {complaint.category}</div>
                <div className="flex items-center gap-2 text-civic-600"><Calendar size={15} className="text-civic-400" /> {formatDate(complaint.createdAt)}</div>
                <div className="flex items-center gap-2 text-civic-600"><MapPin size={15} className="text-civic-400" /> {complaint.address}</div>
                {complaint.department && (
                  <div className="flex items-center gap-2 text-civic-600"><BuildingIcon size={15} className="text-civic-400" /> {complaint.department.name}</div>
                )}
                {complaint.officer && (
                  <div className="flex items-center gap-2 text-civic-600"><UserRound size={15} className="text-civic-400" /> {complaint.officer.name}</div>
                )}
              </div>

              {complaint.images?.length > 0 && (
                <div className="mt-4">
                  <p className="mb-2 text-xs font-medium text-civic-400">Attached photos</p>
                  <div className="flex flex-wrap gap-2">
                    {complaint.images.map((img, i) => (
                      <img key={i} src={img.url} alt={`Complaint evidence ${i + 1}`} className="h-20 w-20 rounded-lg object-cover" />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {user && complaint.status === 'Resolved' && !complaint.feedbackGiven && !feedbackSubmitted && (
              <FeedbackForm complaintId={complaint._id} onSubmitted={() => setFeedbackSubmitted(true)} />
            )}
          </div>

          <div className="card">
            <h3 className="mb-5 text-sm font-semibold text-civic-900">Status Timeline</h3>
            <ComplaintTimeline complaint={complaint} />
          </div>
        </div>
      )}
    </div>
  );
};

const TrackComplaint = () => {
  const { user } = useAuth();

  if (user) {
    return (
      <CitizenLayout>
        <TrackComplaintContent />
      </CitizenLayout>
    );
  }

  return (
    <div className="min-h-screen bg-civic-50">
      <Navbar />
      <TrackComplaintContent />
      <Footer />
    </div>
  );
};

export default TrackComplaint;
