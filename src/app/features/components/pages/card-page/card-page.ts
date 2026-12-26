import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatCard,
  MatCardActions,
  MatCardAppearance,
  MatCardAvatar,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { MatProgressBar } from '@angular/material/progress-bar';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { MountainIcon, PackageIcon } from '@hugeicons/core-free-icons';

interface CardVariant {
  appearance: MatCardAppearance;
  label: string;
  description: string;
}

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
    HugeiconsIconComponent,
    MatButton,
    MatCard,
    MatCardActions,
    MatCardAvatar,
    MatCardContent,
    MatCardFooter,
    MatCardHeader,
    MatCardImage,
    MatCardSubtitle,
    MatCardTitle,
    MatProgressBar,
    NgOptimizedImage,
  ],
  selector: 'app-card-page',
  templateUrl: './card-page.html',
})
export class CardPage {
  protected readonly avatarIcon = PackageIcon;
  protected readonly landscapeIcon = MountainIcon;

  protected readonly variants: CardVariant[] = [
    {
      appearance: 'outlined',
      label: 'Outlined',
      description: 'A border and no shadow. The default choice on a plain background.',
    },
    {
      appearance: 'filled',
      label: 'Filled',
      description: 'A tinted container and no shadow. Use it to set a card apart without a border.',
    },
    {
      appearance: 'raised',
      label: 'Elevated',
      description: 'A shadow. Only over an image or a busy background.',
    },
  ];
}
