import { ThemeColorOption, ThemeColors } from '../models/theme.model';

export const DEFAULT_THEME_COLORS: Readonly<ThemeColors> = {
  primary: '#162456',
  secondary: '#3b63a3',
  tertiary: '#6e9ee5',
  neutral: '#eef2ff',
  neutralVariant: '#f6fafd',
  error: '#ec003f',
};

export const THEME_COLOR_OPTIONS: readonly ThemeColorOption[] = [
  { key: 'primary', label: 'Primary' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'tertiary', label: 'Tertiary' },
  { key: 'neutral', label: 'Neutral' },
  { key: 'neutralVariant', label: 'Neutral variant' },
  { key: 'error', label: 'Error' },
];

export function isSameThemeColors(a: ThemeColors, b: ThemeColors): boolean {
  return THEME_COLOR_OPTIONS.every(({ key }) => a[key].toLowerCase() === b[key].toLowerCase());
}
