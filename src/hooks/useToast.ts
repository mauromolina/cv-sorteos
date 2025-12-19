import toast from 'react-hot-toast';

export const useToast = () => {
  const showSuccess = (message: string, options?: { icon?: string; description?: string }) => {
    toast.success(message, {
      style: {
        borderRadius: '12px',
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        color: '#fff',
        boxShadow: '0 8px 32px rgba(16, 185, 129, 0.3)',
      },
      icon: options?.icon || '✅',
      duration: 3000,
    });
  };

  const showError = (message: string, options?: { icon?: string; description?: string }) => {
    toast.error(message, {
      style: {
        borderRadius: '12px',
        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        color: '#fff',
        boxShadow: '0 8px 32px rgba(239, 68, 68, 0.3)',
      },
      icon: options?.icon || '❌',
      duration: 4000,
    });
  };

  const showInfo = (message: string, options?: { icon?: string; description?: string }) => {
    toast(message, {
      style: {
        borderRadius: '12px',
        background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
        color: '#fff',
        boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)',
      },
      icon: options?.icon || 'ℹ️',
      duration: 3000,
    });
  };

  const showWarning = (message: string, options?: { icon?: string; description?: string }) => {
    toast(message, {
      style: {
        borderRadius: '12px',
        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        color: '#fff',
        boxShadow: '0 8px 32px rgba(245, 158, 11, 0.3)',
      },
      icon: options?.icon || '⚠️',
      duration: 3500,
    });
  };

  const showCustom = (message: string, gradient: string, icon?: string) => {
    toast(message, {
      style: {
        borderRadius: '12px',
        background: gradient,
        color: '#fff',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
      },
      icon: icon || '🎉',
      duration: 3000,
    });
  };

  return {
    showSuccess,
    showError,
    showInfo,
    showWarning,
    showCustom,
  };
};