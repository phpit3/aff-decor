/**
 * Toast Notification Utilities
 *
 * Provides typed wrapper functions for react-hot-toast with consistent styling.
 * Supports: success, error, info, warning, loading, and promise toasts.
 */

import toast, { type ToastOptions } from 'react-hot-toast';
import { CheckCircle, XCircle, Info, AlertTriangle } from 'lucide-react';
import { createElement } from 'react';

const defaultOptions: ToastOptions = {
  duration: 4000,
};

/**
 * Show success toast - green styling
 */
export function showSuccess(message: string, options?: ToastOptions) {
  return toast.success(message, {
    ...defaultOptions,
    ...options,
    style: {
      background: '#ecfdf5',
      color: '#065f46',
      border: '1px solid #a7f3d0',
    },
    icon: createElement(CheckCircle, { className: 'w-5 h-5 text-emerald-600' }),
  });
}

/**
 * Show error toast - red styling with longer duration
 */
export function showError(message: string, options?: ToastOptions) {
  return toast.error(message, {
    ...defaultOptions,
    duration: 5000,
    ...options,
    style: {
      background: '#fef2f2',
      color: '#991b1b',
      border: '1px solid #fecaca',
    },
    icon: createElement(XCircle, { className: 'w-5 h-5 text-red-600' }),
  });
}

/**
 * Show info toast - blue styling (custom)
 */
export function showInfo(message: string, options?: ToastOptions) {
  return toast(message, {
    ...defaultOptions,
    ...options,
    style: {
      background: '#eff6ff',
      color: '#1e40af',
      border: '1px solid #bfdbfe',
    },
    icon: createElement(Info, { className: 'w-5 h-5 text-blue-600' }),
  });
}

/**
 * Show warning toast - yellow/amber styling (custom)
 */
export function showWarning(message: string, options?: ToastOptions) {
  return toast(message, {
    ...defaultOptions,
    ...options,
    style: {
      background: '#fffbeb',
      color: '#92400e',
      border: '1px solid #fde68a',
    },
    icon: createElement(AlertTriangle, { className: 'w-5 h-5 text-amber-600' }),
  });
}

/**
 * Show loading toast - returns toast ID for later dismissal
 */
export function showLoading(message: string, options?: ToastOptions) {
  return toast.loading(message, {
    ...options,
    style: {
      background: '#f9fafb',
      color: '#374151',
      border: '1px solid #e5e7eb',
    },
  });
}

/**
 * Promise toast - handles async operations with loading/success/error states
 */
type PromiseMessages<T> = {
  loading: string;
  success: string | ((data: T) => string);
  error: string | ((err: unknown) => string);
};

export function showPromise<T>(
  promise: Promise<T>,
  messages: PromiseMessages<T>,
  options?: ToastOptions
) {
  return toast.promise(promise, messages, {
    ...defaultOptions,
    ...options,
  });
}

/**
 * Dismiss toast(s)
 * @param toastId - Specific toast ID to dismiss. If not provided, dismisses all.
 */
export function dismiss(toastId?: string) {
  if (toastId) {
    toast.dismiss(toastId);
  } else {
    toast.dismiss();
  }
}

// Re-export toast for custom usage
export { toast };
