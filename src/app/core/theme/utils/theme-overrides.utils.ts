import { hexFromArgb, TonalPalette } from '@material/material-color-utilities';
import { ThemeVariables } from '../models/theme.model';

const OUTLINE_VARIANT = 'light-dark(#e5e5e5, rgb(255 255 255 / 10%))';

export function generateThemeOverrides(neutral: TonalPalette): ThemeVariables {
  const tone = (value: number) => hexFromArgb(neutral.tone(value));
  const surface = `light-dark(${tone(100)}, ${tone(6)})`;

  return {
    '--mat-sys-background': surface,
    '--mat-sys-surface': surface,
    '--mat-sys-surface-bright': `light-dark(${tone(100)}, ${tone(24)})`,
    '--mat-sys-outline-variant': OUTLINE_VARIANT,
  };
}
