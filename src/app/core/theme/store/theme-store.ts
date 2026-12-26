import { DOCUMENT, inject, Service, signal } from '@angular/core';
import { THEME_MODES, THEME_STORAGE_KEY, ThemeMode } from '../models/theme.model';

@Service()
export class ThemeStore {
  private readonly document = inject(DOCUMENT);
  private readonly selected = signal<ThemeMode>(this.read());

  readonly mode = this.selected.asReadonly();

  constructor() {
    this.apply(this.selected());
    this.write(this.selected());
    this.document.defaultView?.addEventListener('storage', (event) => {
      if (event.key === THEME_STORAGE_KEY) {
        const mode = this.read();
        this.selected.set(mode);
        this.apply(mode);
      }
    });
  }

  select(mode: ThemeMode): void {
    this.selected.set(mode);
    this.apply(mode);
    this.write(mode);
  }

  private apply(mode: ThemeMode): void {
    const root = this.document.documentElement;
    if (mode === 'system') {
      root.style.removeProperty('color-scheme');
    } else {
      root.style.setProperty('color-scheme', mode);
    }
  }

  private read(): ThemeMode {
    try {
      const stored = this.document.defaultView?.localStorage.getItem(THEME_STORAGE_KEY);
      return THEME_MODES.find((mode) => mode === stored) ?? 'system';
    } catch {
      return 'system';
    }
  }

  private write(mode: ThemeMode): void {
    try {
      const storage = this.document.defaultView?.localStorage;
      if (mode === 'system') {
        storage?.removeItem(THEME_STORAGE_KEY);
      } else {
        storage?.setItem(THEME_STORAGE_KEY, mode);
      }
    } catch {
      return;
    }
  }
}
