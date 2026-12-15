import { ThemeColors, ThemeVariables } from '../models/theme.model';
import {
  getAllSysVariablesCSS,
  getColorPalettes,
  getMaterialDynamicScheme,
} from './material-theme-color/material-theme-color.utils';

const COLOR_VARIABLE_PATTERN = /(--mat-sys-[\w-]+): (light-dark\([^;]+\));/g;

export function generateThemeVariables(colors: ThemeColors): ThemeVariables {
  const palettes = getColorPalettes(
    colors.primary,
    colors.secondary,
    colors.tertiary,
    colors.neutral,
    colors.neutralVariant,
    colors.error,
  );

  const [lightScheme, darkScheme] = [false, true].map((isDark) => {
    const scheme = getMaterialDynamicScheme(
      palettes.primary,
      palettes.secondary,
      palettes.tertiary,
      palettes.neutral,
      palettes.neutralVariant,
      isDark,
      0,
    );
    scheme.errorPalette = palettes.error;
    return scheme;
  });

  const css = getAllSysVariablesCSS(lightScheme, darkScheme);

  return Object.fromEntries(
    Array.from(css.matchAll(COLOR_VARIABLE_PATTERN), ([, name, value]) => [name, value]),
  );
}
