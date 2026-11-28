import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [
    ColorExample,
    MatButton,
    MatDivider,
    MatFormField,
    MatHint,
    MatInput,
    MatLabel,
    MatSlideToggle,
  ],
  selector: 'app-color-outline',
  templateUrl: './color-outline.html',
})
export class ColorOutline {
  protected readonly settings = [
    { label: 'Language', value: 'English' },
    { label: 'Time zone', value: 'Yangon (UTC+6:30)' },
    { label: 'Currency', value: 'MMK' },
  ];
}
