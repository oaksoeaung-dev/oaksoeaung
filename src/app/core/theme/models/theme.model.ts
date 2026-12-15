import { IconSvgObject } from '@hugeicons/angular';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeOption {
  mode: ThemeMode;
  label: string;
  icon: IconSvgObject;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  tertiary: string;
  neutral: string;
  neutralVariant: string;
  error: string;
}

export type ThemeVariables = Record<string, string>;

export interface ThemeColorScheme {
  colors: ThemeColors;
  variables: ThemeVariables;
}

export interface ThemeColorOption {
  key: keyof ThemeColors;
  label: string;
}
