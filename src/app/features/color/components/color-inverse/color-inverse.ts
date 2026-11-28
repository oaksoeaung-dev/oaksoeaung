import { Component, inject } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Share08Icon } from '@hugeicons/core-free-icons';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltip } from '@angular/material/tooltip';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [ColorExample, HugeiconsIconComponent, MatButton, MatIconButton, MatTooltip],
  selector: 'app-color-inverse',
  templateUrl: './color-inverse.html',
})
export class ColorInverse {
  private readonly snackBar = inject(MatSnackBar);

  protected readonly shareIcon = Share08Icon;

  protected archive(): void {
    this.snackBar.open('Conversation archived', 'Undo', { duration: 5000 });
  }
}
