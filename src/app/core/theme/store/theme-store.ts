import { DOCUMENT, effect, inject, Service, signal } from '@angular/core';
import { ThemeMode } from '../models/theme.model';

const STORAGE_KEY = 'theme-mode';
const THEME_MODES: readonly ThemeMode[] = ['light', 'dark', 'system'];

@Service()
export class ThemeStore {
  private readonly document = inject(DOCUMENT);

  private readonly modeState = signal<ThemeMode>(this.readStoredMode());
  readonly mode = this.modeState.asReadonly();

  constructor() {
    effect(() => {
      const mode = this.mode();
      this.document.documentElement.style.colorScheme = mode === 'system' ? 'light dark' : mode;
      this.writeStoredMode(mode);
    });
  }

  setMode(mode: ThemeMode): void {
    this.modeState.set(mode);
  }

  private readStoredMode(): ThemeMode {
    try {
      const stored = this.document.defaultView?.localStorage.getItem(STORAGE_KEY);
      return THEME_MODES.find((mode) => mode === stored) ?? 'system';
    } catch {
      return 'system';
    }
  }

  private writeStoredMode(mode: ThemeMode): void {
    try {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      return;
    }
  }
}
