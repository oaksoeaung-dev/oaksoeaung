import { computed, DOCUMENT, inject, Service, signal } from '@angular/core';
import {
  THEME_COLORS_STORAGE_KEY,
  THEME_MODES,
  THEME_STORAGE_KEY,
  ThemeColorScheme,
  ThemeMode,
  ThemeOptions,
} from '../models/theme.model';
import {
  COLOR_VARIABLE_PREFIX,
  DEFAULT_THEME_OPTIONS,
  isSameThemeOptions,
  isThemeColorScheme,
} from '../utils/theme-options.utils';

const MORE_CONTRAST_QUERY = '(prefers-contrast: more)';

@Service()
export class ThemeStore {
  private readonly document = inject(DOCUMENT);
  private readonly moreContrast = this.document.defaultView?.matchMedia(MORE_CONTRAST_QUERY);
  private readonly selected = signal<ThemeMode>(this.read());
  private readonly colorScheme = signal<ThemeColorScheme | null>(this.readColorScheme());

  readonly mode = this.selected.asReadonly();
  readonly options = computed<ThemeOptions>(
    () => this.colorScheme()?.options ?? DEFAULT_THEME_OPTIONS,
  );

  constructor() {
    this.apply(this.selected());
    this.write(this.selected());
    this.applyColorScheme(this.colorScheme());
    this.moreContrast?.addEventListener('change', () => this.applyColorScheme(this.colorScheme()));
    this.document.defaultView?.addEventListener('storage', (event) => {
      if (event.key === THEME_STORAGE_KEY) {
        const mode = this.read();
        this.selected.set(mode);
        this.apply(mode);
      }
      if (event.key === THEME_COLORS_STORAGE_KEY) {
        const scheme = this.readColorScheme();
        this.colorScheme.set(scheme);
        this.applyColorScheme(scheme);
      }
    });
  }

  select(mode: ThemeMode): void {
    this.selected.set(mode);
    this.apply(mode);
    this.write(mode);
  }

  setColorScheme(scheme: ThemeColorScheme): void {
    const next = isSameThemeOptions(scheme.options, DEFAULT_THEME_OPTIONS) ? null : scheme;
    this.colorScheme.set(next);
    this.applyColorScheme(next);
    this.writeColorScheme(next);
  }

  private apply(mode: ThemeMode): void {
    const root = this.document.documentElement;
    if (mode === 'system') {
      root.style.removeProperty('color-scheme');
    } else {
      root.style.setProperty('color-scheme', mode);
    }
  }

  private applyColorScheme(scheme: ThemeColorScheme | null): void {
    const { style } = this.document.documentElement;
    const highContrast = this.moreContrast?.matches ? scheme?.highContrastVariables : null;
    Array.from(style)
      .filter((name) => name.startsWith(COLOR_VARIABLE_PREFIX))
      .forEach((name) => style.removeProperty(name));
    Object.entries({ ...scheme?.variables, ...highContrast }).forEach(([name, value]) =>
      style.setProperty(name, value),
    );
  }

  private read(): ThemeMode {
    try {
      const stored = this.document.defaultView?.localStorage.getItem(THEME_STORAGE_KEY);
      return THEME_MODES.find((mode) => mode === stored) ?? 'system';
    } catch {
      return 'system';
    }
  }

  private readColorScheme(): ThemeColorScheme | null {
    try {
      const stored = this.document.defaultView?.localStorage.getItem(THEME_COLORS_STORAGE_KEY);
      const scheme: unknown = stored ? JSON.parse(stored) : null;
      return isThemeColorScheme(scheme) ? scheme : null;
    } catch {
      return null;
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

  private writeColorScheme(scheme: ThemeColorScheme | null): void {
    try {
      const storage = this.document.defaultView?.localStorage;
      if (scheme) {
        storage?.setItem(THEME_COLORS_STORAGE_KEY, JSON.stringify(scheme));
      } else {
        storage?.removeItem(THEME_COLORS_STORAGE_KEY);
      }
    } catch {
      return;
    }
  }
}
