import { Component, computed, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, pattern, required } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { ThemeColorKey, ThemeOptions } from '../../models/theme.model';
import { ThemeStore } from '../../store/theme-store';
import { generateTheme, generateThemeColors } from '../../utils/theme-generator.utils';
import {
  DEFAULT_THEME_OPTIONS,
  HEX_COLOR_PATTERN,
  isHexColor,
  THEME_COLOR_OPTIONS,
} from '../../utils/theme-options.utils';

const HEX_COLOR_MESSAGE = 'Enter a hex color such as #1a2b3c.';

@Component({
  imports: [
    FormField,
    FormRoot,
    LabeledField,
    MatButton,
    MatCheckbox,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
    MatError,
    MatFormField,
    MatInput,
    MatSuffix,
  ],
  selector: 'app-theme-customizer-dialog',
  styleUrl: './theme-customizer-dialog.css',
  templateUrl: './theme-customizer-dialog.html',
})
export class ThemeCustomizerDialog {
  readonly #store = inject(ThemeStore);
  readonly #dialogRef = inject<MatDialogRef<ThemeCustomizerDialog>>(MatDialogRef);

  readonly #options = signal<ThemeOptions>({ ...this.#store.options() });

  protected readonly colorOptions = THEME_COLOR_OPTIONS;

  protected readonly themeForm = form(
    this.#options,
    (path) => {
      required(path.primaryColor, { message: 'Enter the primary color.' });
      for (const { key } of THEME_COLOR_OPTIONS) {
        pattern(path[key], HEX_COLOR_PATTERN, { message: HEX_COLOR_MESSAGE });
      }
    },
    { submission: { action: async () => this.#save() } },
  );

  protected readonly swatches = computed(() => {
    const options = this.#options();
    const valid = (key: ThemeColorKey) => (isHexColor(options[key]) ? options[key] : '');
    const generated = generateThemeColors({
      ...options,
      primaryColor: valid('primaryColor') || DEFAULT_THEME_OPTIONS.primaryColor,
      secondaryColor: valid('secondaryColor'),
      tertiaryColor: valid('tertiaryColor'),
      neutralColor: valid('neutralColor'),
      neutralVariantColor: valid('neutralVariantColor'),
      errorColor: valid('errorColor'),
    });
    return Object.fromEntries(
      THEME_COLOR_OPTIONS.map(({ key }) => [key, (valid(key) || generated[key]).toLowerCase()]),
    );
  });

  protected pick(key: ThemeColorKey, event: Event): void {
    const { value } = event.target as HTMLInputElement;
    this.#options.update((options) => ({ ...options, [key]: value }));
  }

  protected reset(): void {
    this.#options.set({ ...DEFAULT_THEME_OPTIONS });
  }

  #save(): void {
    const options = this.#options();
    this.#store.setColorScheme({ options, ...generateTheme(options) });
    this.#dialogRef.close();
  }
}
