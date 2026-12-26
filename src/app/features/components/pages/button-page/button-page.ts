import { Component } from '@angular/core';
import {
  MatButton,
  MatButtonAppearance,
  MatFabButton,
  MatIconButton,
  MatMiniFabButton,
} from '@angular/material/button';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Add01Icon, Edit02Icon, FavouriteIcon } from '@hugeicons/core-free-icons';

interface ButtonVariant {
  appearance: MatButtonAppearance;
  label: string;
}

@Component({
  imports: [
    HugeiconsIconComponent,
    MatButton,
    MatFabButton,
    MatIconButton,
    MatMiniFabButton,
    MatTooltip,
  ],
  host: { class: 'flex flex-col gap-4' },
  selector: 'app-button-page',
  templateUrl: './button-page.html',
})
export class ButtonPage {
  protected readonly addIcon = Add01Icon;
  protected readonly editIcon = Edit02Icon;
  protected readonly favouriteIcon = FavouriteIcon;

  protected readonly docsUrl = 'https://material.angular.dev/components/button/overview';

  protected readonly variants: ButtonVariant[] = [
    { appearance: 'text', label: 'Text' },
    { appearance: 'elevated', label: 'Elevated' },
    { appearance: 'outlined', label: 'Outlined' },
    { appearance: 'filled', label: 'Filled' },
    { appearance: 'tonal', label: 'Tonal' },
  ];
}
