import { STATUS_STYLES, PRIORITY_STYLES } from '../../utils/constants.js';

export const StatusBadge = ({ status }) => (
  <span className={`badge ${STATUS_STYLES[status] || 'bg-civic-50 text-civic-500 border border-civic-200'}`}>
    {status}
  </span>
);

export const PriorityBadge = ({ priority }) => (
  <span className={`badge ${PRIORITY_STYLES[priority] || ''}`}>
    {priority === 'Critical' && (
      <span className="h-1.5 w-1.5 rounded-full bg-coral-500 animate-pulse" />
    )}
    {priority}
  </span>
);
