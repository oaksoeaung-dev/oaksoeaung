import {
  ThemeColorOption,
  ThemeColorScheme,
  ThemeOptions,
  ThemeVariables,
} from '../models/theme.model';

export const COLOR_VARIABLE_PREFIX = '--mat-sys-';

export const HEX_COLOR_PATTERN = /^#[0-9a-f]{6}$/i;

export const DEFAULT_THEME_OPTIONS: Readonly<ThemeOptions> = {
  primaryColor: '#081f44',
  secondaryColor: '#14366d',
  tertiaryColor: '#4569ad',
  neutralColor: '#fafafa',
  neutralVariantColor: '#e5e5e5',
  errorColor: '',
  includeHighContrast: true,
};

export const THEME_COLOR_OPTIONS: readonly ThemeColorOption[] = [
  { key: 'primaryColor', label: 'Primary', required: true },
  { key: 'secondaryColor', label: 'Secondary', required: false },
  { key: 'tertiaryColor', label: 'Tertiary', required: false },
  { key: 'neutralColor', label: 'Neutral', required: false },
  { key: 'neutralVariantColor', label: 'Neutral variant', required: false },
  { key: 'errorColor', label: 'Error', required: false },
];

export function isHexColor(value: string): boolean {
  return HEX_COLOR_PATTERN.test(value);
}

export function isSameThemeOptions(a: ThemeOptions, b: ThemeOptions): boolean {
  return (
    a.includeHighContrast === b.includeHighContrast &&
    THEME_COLOR_OPTIONS.every(({ key }) => a[key].toLowerCase() === b[key].toLowerCase())
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isThemeOptions(value: unknown): value is ThemeOptions {
  return (
    isRecord(value) &&
    typeof value['includeHighContrast'] === 'boolean' &&
    THEME_COLOR_OPTIONS.every(({ key, required }) => {
      const color = value[key];
      return typeof color === 'string' && (isHexColor(color) || (!required && color === ''));
    })
  );
}

function isThemeVariables(value: unknown): value is ThemeVariables {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([name, color]) => name.startsWith(COLOR_VARIABLE_PREFIX) && typeof color === 'string',
    )
  );
}

export function isThemeColorScheme(value: unknown): value is ThemeColorScheme {
  return (
    isRecord(value) &&
    isThemeOptions(value['options']) &&
    isThemeVariables(value['variables']) &&
    (value['highContrastVariables'] === null || isThemeVariables(value['highContrastVariables']))
  );
}
