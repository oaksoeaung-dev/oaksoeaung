export type ThemeMode = 'system' | 'light' | 'dark';

export const THEME_MODES: readonly ThemeMode[] = ['light', 'dark', 'system'];

export const THEME_STORAGE_KEY = 'osa-theme';

export const THEME_COLORS_STORAGE_KEY = 'osa-theme-colors';

export interface ThemeOptions {
  primaryColor: string;
  secondaryColor: string;
  tertiaryColor: string;
  neutralColor: string;
  neutralVariantColor: string;
  errorColor: string;
  includeHighContrast: boolean;
}

export type ThemeColorKey = Exclude<keyof ThemeOptions, 'includeHighContrast'>;

export type ThemeColors = Record<ThemeColorKey, string>;

export type ThemeVariables = Record<string, string>;

export interface GeneratedTheme {
  variables: ThemeVariables;
  highContrastVariables: ThemeVariables | null;
}

export interface ThemeColorScheme extends GeneratedTheme {
  options: ThemeOptions;
}

export interface ThemeColorOption {
  key: ThemeColorKey;
  label: string;
  required: boolean;
}
