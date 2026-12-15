import { computed, DOCUMENT, effect, inject, Service, signal } from '@angular/core';
import { ThemeColors, ThemeColorScheme, ThemeMode } from '../models/theme.model';
import { DEFAULT_THEME_COLORS, isSameThemeColors } from '../utils/theme-colors.utils';

const MODE_STORAGE_KEY = 'theme-mode';
const COLOR_SCHEME_STORAGE_KEY = 'theme-color-scheme';
const COLOR_VARIABLE_PREFIX = '--mat-sys-';
const THEME_MODES: readonly ThemeMode[] = ['light', 'dark', 'system'];

@Service()
export class ThemeStore {
  readonly #document = inject(DOCUMENT);

  readonly #modeState = signal<ThemeMode>(this.#readStoredMode());
  readonly mode = this.#modeState.asReadonly();

  readonly #colorSchemeState = signal<ThemeColorScheme | null>(this.#readStoredColorScheme());
  readonly colors = computed<ThemeColors>(
    () => this.#colorSchemeState()?.colors ?? DEFAULT_THEME_COLORS,
  );

  constructor() {
    effect(() => {
      const mode = this.mode();
      this.#document.documentElement.style.colorScheme = mode === 'system' ? 'light dark' : mode;
      this.#writeStored(MODE_STORAGE_KEY, mode);
    });

    effect(() => {
      const scheme = this.#colorSchemeState();
      this.#applyColorScheme(scheme);
      this.#writeStored(COLOR_SCHEME_STORAGE_KEY, scheme && JSON.stringify(scheme));
    });
  }

  setMode(mode: ThemeMode): void {
    this.#modeState.set(mode);
  }

  setColorScheme(scheme: ThemeColorScheme): void {
    this.#colorSchemeState.set(
      isSameThemeColors(scheme.colors, DEFAULT_THEME_COLORS) ? null : scheme,
    );
  }

  #applyColorScheme(scheme: ThemeColorScheme | null): void {
    const { style } = this.#document.documentElement;
    Array.from(style)
      .filter((name) => name.startsWith(COLOR_VARIABLE_PREFIX))
      .forEach((name) => style.removeProperty(name));
    Object.entries(scheme?.variables ?? {}).forEach(([name, value]) =>
      style.setProperty(name, value),
    );
  }

  #readStoredMode(): ThemeMode {
    const stored = this.#readStored(MODE_STORAGE_KEY);
    return THEME_MODES.find((mode) => mode === stored) ?? 'system';
  }

  #readStoredColorScheme(): ThemeColorScheme | null {
    try {
      const stored: Partial<ThemeColorScheme> | null = JSON.parse(
        this.#readStored(COLOR_SCHEME_STORAGE_KEY) ?? 'null',
      );
      return stored?.colors && stored.variables
        ? { colors: { ...DEFAULT_THEME_COLORS, ...stored.colors }, variables: stored.variables }
        : null;
    } catch {
      return null;
    }
  }

  #readStored(key: string): string | null {
    try {
      return this.#document.defaultView?.localStorage.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  #writeStored(key: string, value: string | null): void {
    try {
      if (value === null) {
        this.#document.defaultView?.localStorage.removeItem(key);
      } else {
        this.#document.defaultView?.localStorage.setItem(key, value);
      }
    } catch {
      return;
    }
  }
}
