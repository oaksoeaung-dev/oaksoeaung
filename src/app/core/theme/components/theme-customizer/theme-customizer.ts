import { Component, inject } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { PaintBoardIcon } from '@hugeicons/core-free-icons';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  imports: [HugeiconsIconComponent, MatButtonModule, MatTooltipModule],
  selector: 'app-theme-customizer',
  templateUrl: './theme-customizer.html',
})
export class ThemeCustomizer {
  readonly #dialog = inject(MatDialog);

  protected readonly icon = PaintBoardIcon;

  protected async openDialog(): Promise<void> {
    const { ThemeCustomizerDialog } =
      await import('../theme-customizer-dialog/theme-customizer-dialog');
    this.#dialog.open(ThemeCustomizerDialog);
  }
}
