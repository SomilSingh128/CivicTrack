import { AlertTriangle, X } from 'lucide-react';

const ConfirmDialog = ({ open, title, description, confirmLabel = 'Confirm', danger = false, onConfirm, onCancel }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-civic-900/40 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-cardHover">
        <div className="mb-4 flex items-start justify-between">
          <div className={`flex h-10 w-10 items-center justify-center rounded-full ${danger ? 'bg-red-50 text-coral-500' : 'bg-signal-50 text-signal-600'}`}>
            <AlertTriangle size={20} />
          </div>
          <button onClick={onCancel} aria-label="Close dialog" className="text-civic-300 hover:text-civic-600">
            <X size={18} />
          </button>
        </div>
        <h3 className="text-lg font-semibold text-civic-900">{title}</h3>
        {description && <p className="mt-2 text-sm text-civic-500">{description}</p>}
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="btn-secondary">Cancel</button>
          <button
            onClick={onConfirm}
            className={danger ? 'inline-flex items-center justify-center gap-2 rounded-full bg-coral-500 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-coral-600' : 'btn-accent'}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
