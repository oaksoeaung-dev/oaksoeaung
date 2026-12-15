import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ThemeColors } from '../../models/theme.model';
import { ThemeStore } from '../../store/theme-store';
import { DEFAULT_THEME_COLORS, THEME_COLOR_OPTIONS } from '../../utils/theme-colors.utils';
import { generateThemeVariables } from '../../utils/theme-generator.utils';

@Component({
  imports: [FormField, FormRoot, MatButtonModule, MatDialogModule],
  selector: 'app-theme-customizer-dialog',
  templateUrl: './theme-customizer-dialog.html',
})
export class ThemeCustomizerDialog {
  readonly #store = inject(ThemeStore);
  readonly #dialogRef = inject<MatDialogRef<ThemeCustomizerDialog>>(MatDialogRef);

  readonly #colors = signal<ThemeColors>({ ...this.#store.colors() });

  protected readonly options = THEME_COLOR_OPTIONS;

  protected readonly colorsForm = form(this.#colors, {
    submission: { action: async () => this.#save() },
  });

  protected reset(): void {
    this.#colors.set({ ...DEFAULT_THEME_COLORS });
  }

  #save(): void {
    const colors = this.#colors();
    this.#store.setColorScheme({ colors, variables: generateThemeVariables(colors) });
    this.#dialogRef.close();
  }
}
