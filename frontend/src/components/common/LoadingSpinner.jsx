import { Building2 } from 'lucide-react';

const LoadingSpinner = ({ label = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-16 text-civic-400">
    <div className="relative flex h-12 w-12 items-center justify-center">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-300 opacity-40" />
      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-civic-700 text-white">
        <Building2 size={18} />
      </span>
    </div>
    <p className="text-sm font-medium">{label}</p>
  </div>
);

export default LoadingSpinner;
