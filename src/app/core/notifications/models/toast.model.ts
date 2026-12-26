import { Signal, WritableSignal } from '@angular/core';
import { ToastPosition } from '@ngxpert/hot-toast';

export type ToastType = 'default' | 'success' | 'error' | 'warning' | 'info' | 'loading';

export interface ToastAction {
  label: string;
  run: () => void;
}

export interface ToastMessage {
  title: string;
  description?: string;
  action?: ToastAction;
}

export interface ToastContent extends ToastMessage {
  type: ToastType;
}

export interface ToastOptions {
  description?: string;
  action?: ToastAction;
  duration?: number;
  persistent?: boolean;
  position?: ToastPosition;
}

export interface ToastObserveMessages {
  loading: string | ToastMessage;
  success: string | ToastMessage;
  error: string | ToastMessage;
}

export interface ToastData {
  content: WritableSignal<ToastContent>;
  dismissed: Signal<boolean>;
  duration: number | null;
  persistent: boolean;
  position: ToastPosition;
}

export interface ToastHandle {
  update: (content: ToastContent) => void;
  dismiss: () => void;
}

export const DEFAULT_TOAST_POSITION: ToastPosition = 'top-right';
