import { Inbox } from 'lucide-react';

const EmptyState = ({ icon: Icon = Inbox, title = 'Nothing here yet', description, action }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-civic-200 bg-white px-6 py-14 text-center">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-civic-50 text-civic-400">
      <Icon size={26} />
    </div>
    <h3 className="text-base font-semibold text-civic-800">{title}</h3>
    {description && <p className="mt-1 max-w-sm text-sm text-civic-400">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
