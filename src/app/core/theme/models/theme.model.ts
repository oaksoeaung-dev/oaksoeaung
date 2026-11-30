import { IconSvgObject } from '@hugeicons/angular';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeOption {
  mode: ThemeMode;
  label: string;
  icon: IconSvgObject;
}
