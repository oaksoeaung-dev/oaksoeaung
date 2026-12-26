import { DynamicScheme, hexFromArgb, TonalPalette } from '@material/material-color-utilities';
import { GeneratedTheme, ThemeColors, ThemeOptions, ThemeVariables } from '../models/theme.model';
import {
  ColorPalettes,
  getAllSysVariablesCSS,
  getColorPalettes,
  getHighContrastOverridesCSS,
  getMaterialDynamicScheme,
} from './material-theme-color/material-theme-color.utils';
import { generateThemeOverrides } from './theme-overrides.utils';

const COLOR_VARIABLE_PATTERN = /(--mat-sys-[\w-]+): (light-dark\([^;]+\));/g;

function toVariables(css: string): ThemeVariables {
  return Object.fromEntries(
    Array.from(css.matchAll(COLOR_VARIABLE_PATTERN), ([, name, value]) => [name, value]),
  );
}

function toColorPalettes(options: ThemeOptions): ColorPalettes {
  return getColorPalettes(
    options.primaryColor,
    options.secondaryColor,
    options.tertiaryColor,
    options.neutralColor,
    options.neutralVariantColor,
    options.errorColor,
  );
}

function toScheme(
  options: ThemeOptions,
  colorPalettes: ColorPalettes,
  isDark: boolean,
  contrastLevel: number,
): DynamicScheme {
  const scheme = getMaterialDynamicScheme(
    colorPalettes.primary,
    colorPalettes.secondary,
    colorPalettes.tertiary,
    colorPalettes.neutral,
    colorPalettes.neutralVariant,
    isDark,
    contrastLevel,
  );
  if (options.errorColor) {
    scheme.errorPalette = colorPalettes.error;
  }
  return scheme;
}

export function generateTheme(options: ThemeOptions): GeneratedTheme {
  const colorPalettes = toColorPalettes(options);
  const variables = toVariables(
    getAllSysVariablesCSS(
      toScheme(options, colorPalettes, false, 0),
      toScheme(options, colorPalettes, true, 0),
    ),
  );
  const highContrastVariables = options.includeHighContrast
    ? toVariables(
        getHighContrastOverridesCSS(
          toScheme(options, colorPalettes, false, 1),
          toScheme(options, colorPalettes, true, 1),
        ),
      )
    : null;

  return {
    variables: { ...variables, ...generateThemeOverrides(colorPalettes.neutral) },
    highContrastVariables,
  };
}

export function generateThemeColors(options: ThemeOptions): ThemeColors {
  const colorPalettes = toColorPalettes(options);
  const keyColor = (palette: TonalPalette) => hexFromArgb(palette.keyColor.toInt());

  return {
    primaryColor: keyColor(colorPalettes.primary),
    secondaryColor: keyColor(colorPalettes.secondary),
    tertiaryColor: keyColor(colorPalettes.tertiary),
    neutralColor: keyColor(colorPalettes.neutral),
    neutralVariantColor: keyColor(colorPalettes.neutralVariant),
    errorColor: keyColor(colorPalettes.error),
  };
}
