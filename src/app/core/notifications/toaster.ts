import { inject, Service, signal, WritableSignal } from '@angular/core';
import { HotToastService, ToastPosition } from '@ngxpert/hot-toast';
import { defer, finalize, MonoTypeOperatorFunction, tap } from 'rxjs';
import { Toast } from './components/toast/toast';
import {
  DEFAULT_TOAST_POSITION,
  ToastContent,
  ToastData,
  ToastHandle,
  ToastMessage,
  ToastObserveMessages,
  ToastOptions,
  ToastType,
} from './models/toast.model';
import { ToastStore } from './store/toast-store';

const MAX_DURATION = 2_147_483_647 - 1000;
const MAX_TOASTS = 3;

interface OpenToast {
  content: WritableSignal<ToastContent>;
  persistent: boolean;
  position: ToastPosition;
  close: () => void;
}

function toMessage(message: string | ToastMessage): ToastMessage {
  return typeof message === 'string' ? { title: message } : message;
}

@Service()
export class Toaster {
  private readonly hotToast = inject(HotToastService);
  private readonly store = inject(ToastStore);
  private readonly opened: OpenToast[] = [];

  show(title: string, options?: ToastOptions): ToastHandle {
    return this.open('default', title, options);
  }

  success(title: string, options?: ToastOptions): ToastHandle {
    return this.open('success', title, options);
  }

  error(title: string, options?: ToastOptions): ToastHandle {
    return this.open('error', title, options);
  }

  warning(title: string, options?: ToastOptions): ToastHandle {
    return this.open('warning', title, options);
  }

  info(title: string, options?: ToastOptions): ToastHandle {
    return this.open('info', title, options);
  }

  loading(title: string, options?: ToastOptions): ToastHandle {
    return this.open('loading', title, options);
  }

  observe<T>(messages: ToastObserveMessages): MonoTypeOperatorFunction<T> {
    return (source) =>
      defer(() => {
        const loading = toMessage(messages.loading);
        const handle = this.open('loading', loading.title, loading);
        let settled = false;
        const settle = (type: ToastType, message: string | ToastMessage): void => {
          settled = true;
          handle.update({ type, ...toMessage(message) });
        };
        return source.pipe(
          tap({
            next: () => settle('success', messages.success),
            error: () => settle('error', messages.error),
          }),
          finalize(() => {
            if (!settled) {
              handle.dismiss();
            }
          }),
        );
      });
  }

  dismissAll(): void {
    for (const entry of [...this.opened]) {
      entry.close();
    }
  }

  private open(type: ToastType, title: string, options: ToastOptions = {}): ToastHandle {
    let entry = this.create(
      { type, title, description: options.description, action: options.action },
      options,
    );
    return {
      update: (next) => {
        if (next.type !== 'loading' && this.buried(entry)) {
          entry.close();
          entry = this.create(next, options);
        } else {
          entry.content.set(next);
        }
      },
      dismiss: () => entry.close(),
    };
  }

  private create(initial: ToastContent, options: ToastOptions): OpenToast {
    const content = signal(initial);
    const dismissed = signal(false);
    const duration = options.duration ?? null;
    const timed = duration === null || (duration >= 0 && duration <= MAX_DURATION);
    const data: ToastData = {
      content,
      dismissed,
      duration: timed ? duration : null,
      persistent: options.persistent ?? !timed,
      position: options.position ?? DEFAULT_TOAST_POSITION,
    };
    this.makeRoom(data.position);
    const ref = this.hotToast.show(Toast, { data, position: data.position });
    const entry: OpenToast = {
      content,
      persistent: data.persistent,
      position: data.position,
      close: () => {
        this.forget(entry);
        dismissed.set(true);
      },
    };
    this.opened.push(entry);
    ref.afterClosed.subscribe(() => this.forget(entry));
    return entry;
  }

  private buried(entry: OpenToast): boolean {
    if (this.store.expanded()) {
      return false;
    }
    const stack = this.opened.filter((other) => other.position === entry.position);
    const index = stack.indexOf(entry);
    return index >= 0 && stack.length - 1 - index >= MAX_TOASTS;
  }

  private makeRoom(position: ToastPosition): void {
    const stack = this.opened.filter((entry) => entry.position === position);
    if (stack.length < MAX_TOASTS) {
      return;
    }
    stack.find((entry) => !entry.persistent && entry.content().type !== 'loading')?.close();
  }

  private forget(entry: OpenToast): void {
    const index = this.opened.indexOf(entry);
    if (index >= 0) {
      this.opened.splice(index, 1);
    }
  }
}
