import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, MapPin, Calendar, Tag, ArrowRight } from 'lucide-react';
import CitizenLayout from '../../components/citizen/CitizenLayout.jsx';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import { StatusBadge } from '../../components/common/Badges.jsx';
import api from '../../api/axios.js';
import { formatDate } from '../../utils/constants.js';

const ComplaintSuccess = () => {
  const { complaintId } = useParams();
  const [complaint, setComplaint] = useState(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get(`/complaints/${complaintId}`);
      setComplaint(data.complaint);
    };
    load();
  }, [complaintId]);

  if (!complaint) {
    return (
      <CitizenLayout>
        <LoadingSpinner label="Loading confirmation..." />
      </CitizenLayout>
    );
  }

  return (
    <CitizenLayout>
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-signal-50 text-signal-600">
          <CheckCircle2 size={32} />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-civic-900">Complaint Submitted Successfully</h1>
        <p className="mt-2 text-sm text-civic-500">
          Thank you for reporting this issue. Our team will review and act on it shortly.
        </p>

        <div className="card mt-8 text-left">
          <div className="flex items-center justify-between border-b border-civic-100 pb-4">
            <span className="font-display text-lg font-bold text-civic-900">{complaint.complaintId}</span>
            <StatusBadge status={complaint.status} />
          </div>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center gap-2 text-civic-600">
              <Tag size={15} className="text-civic-400" /> {complaint.category}
            </div>
            <div className="flex items-center gap-2 text-civic-600">
              <MapPin size={15} className="text-civic-400" /> {complaint.address}
            </div>
            <div className="flex items-center gap-2 text-civic-600">
              <Calendar size={15} className="text-civic-400" /> {formatDate(complaint.createdAt)}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to={`/track/${complaint.complaintId}`} className="btn-accent">
            Track Complaint <ArrowRight size={16} />
          </Link>
          <Link to="/dashboard" className="btn-secondary">Back to Dashboard</Link>
        </div>
      </div>
    </CitizenLayout>
  );
};

export default ComplaintSuccess;
