import React, { useEffect } from 'react';

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastSystemProps {
  toasts: Toast[];
  removeToast: (id: number) => void;
}

export const ToastSystem: React.FC<ToastSystemProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-24 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={() => removeToast(toast.id)} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: Toast; onRemove: () => void }> = ({ toast, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onRemove]);

  const getColors = () => {
    switch (toast.type) {
      case 'success': return 'border-boros-teal text-boros-teal shadow-[0_0_15px_rgba(0,196,204,0.3)]';
      case 'error': return 'border-red-500 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]';
      default: return 'border-boros-orange text-boros-orange shadow-[0_0_15px_rgba(255,107,53,0.3)]';
    }
  };

  const getIcon = () => {
    switch (toast.type) {
      case 'success': return 'fa-check-circle';
      case 'error': return 'fa-exclamation-triangle';
      default: return 'fa-info-circle';
    }
  };

  return (
    <div className={`pointer-events-auto min-w-[300px] bg-[#0a0a12]/90 backdrop-blur-md border-l-4 p-4 rounded-r shadow-xl flex items-center gap-4 animate-float transition-all ${getColors()}`}>
      <div className="text-xl">
        <i className={`fas ${getIcon()}`}></i>
      </div>
      <div className="flex-1">
        <h4 className="text-xs font-bold uppercase tracking-widest mb-1 text-white">System Notification</h4>
        <p className="text-sm font-mono text-gray-300">{toast.message}</p>
      </div>
      <button onClick={onRemove} className="text-gray-500 hover:text-white transition-colors">
        <i className="fas fa-times"></i>
      </button>
    </div>
  );
};
