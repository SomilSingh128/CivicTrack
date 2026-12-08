import { Check, Clock, X } from 'lucide-react';
import { TIMELINE_STAGES, formatDateTime } from '../../utils/constants.js';

const ComplaintTimeline = ({ complaint }) => {
  const isRejected = complaint.status === 'Rejected';
  const completedStages = complaint.timeline.map((t) => t.stage);
  const currentIndex = isRejected
    ? -1
    : TIMELINE_STAGES.reduce((acc, stage, i) => (completedStages.includes(stage) ? i : acc), -1);

  if (isRejected) {
    const rejectedEvent = complaint.timeline.find((t) => t.stage === 'Rejected');
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-coral-500 text-white">
            <X size={16} />
          </span>
          <div>
            <p className="font-semibold text-coral-700">Complaint Rejected</p>
            <p className="text-xs text-coral-500">{rejectedEvent ? formatDateTime(rejectedEvent.date) : ''}</p>
          </div>
        </div>
        {complaint.rejectionReason && (
          <p className="mt-3 text-sm text-coral-700">Reason: {complaint.rejectionReason}</p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {TIMELINE_STAGES.map((stage, i) => {
        const event = complaint.timeline.find((t) => t.stage === stage);
        const done = i <= currentIndex && event;
        const isCurrent = i === currentIndex;
        const isLast = i === TIMELINE_STAGES.length - 1;

        return (
          <div key={stage} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast && (
              <span className={`absolute left-4 top-9 h-full w-0.5 -translate-x-1/2 ${done && i < currentIndex ? 'bg-signal-400' : 'bg-civic-100'}`} />
            )}
            <span
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                done ? (isCurrent ? 'bg-signal-500 text-white ring-4 ring-signal-100' : 'bg-signal-500 text-white') : 'bg-civic-100 text-civic-400'
              }`}
            >
              {done ? <Check size={15} /> : <Clock size={13} />}
            </span>
            <div className="pt-1">
              <p className={`text-sm font-semibold ${done ? 'text-civic-900' : 'text-civic-400'}`}>{stage}</p>
              {event ? (
                <>
                  <p className="mt-0.5 text-xs text-civic-400">{formatDateTime(event.date)}</p>
                  {event.note && <p className="mt-1 text-sm text-civic-500">{event.note}</p>}
                </>
              ) : (
                <p className="mt-0.5 text-xs text-civic-300">Pending</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ComplaintTimeline;
