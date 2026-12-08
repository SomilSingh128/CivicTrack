import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

let idCounter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    const id = idCounter++;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4500);
  }, [removeToast]);

  const icons = {
    success: <CheckCircle2 size={18} className="text-signal-500" />,
    error: <XCircle size={18} className="text-coral-500" />,
    info: <Info size={18} className="text-civic-500" />
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2 sm:bottom-6 sm:right-6">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="flex items-start gap-3 rounded-xl border border-civic-100 bg-white p-4 shadow-cardHover animate-[fadeIn_0.2s_ease-out]"
          >
            {icons[t.type]}
            <p className="flex-1 text-sm text-civic-800">{t.message}</p>
            <button onClick={() => removeToast(t.id)} aria-label="Dismiss notification" className="text-civic-300 hover:text-civic-600">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
