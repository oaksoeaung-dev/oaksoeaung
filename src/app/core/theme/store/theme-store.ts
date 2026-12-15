import { computed, DOCUMENT, effect, inject, Service, signal } from '@angular/core';
import { ThemeColors, ThemeColorScheme, ThemeMode } from '../models/theme.model';
import { DEFAULT_THEME_COLORS, isSameThemeColors } from '../utils/theme-colors.utils';

const COLOR_VARIABLE_PREFIX = '--mat-sys-';

@Service()
export class ThemeStore {
  readonly #document = inject(DOCUMENT);

  readonly #modeState = signal<ThemeMode>('system');
  readonly mode = this.#modeState.asReadonly();

  readonly #colorSchemeState = signal<ThemeColorScheme | null>(null);
  readonly colors = computed<ThemeColors>(
    () => this.#colorSchemeState()?.colors ?? DEFAULT_THEME_COLORS,
  );

  constructor() {
    effect(() => {
      const mode = this.mode();
      this.#document.documentElement.style.colorScheme = mode === 'system' ? 'light dark' : mode;
    });

    effect(() => this.#applyColorScheme(this.#colorSchemeState()));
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
}
