import { NgOptimizedImage, provideImgixLoader } from '@angular/common';
import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
  MatDatepickerToggleIcon,
} from '@angular/material/datepicker';
import { MatFormField, MatHint, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Calendar03Icon } from '@hugeicons/core-free-icons';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { Capitalize } from '../../directives/capitalize';
import { ImageTooltip } from '../../directives/image-tooltip';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
    Capitalize,
    HugeiconsIconComponent,
    ImageTooltip,
    LabeledField,
    MatButton,
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepickerToggleIcon,
    MatFormField,
    MatHint,
    MatInput,
    MatSuffix,
    NgOptimizedImage,
  ],
  providers: [provideImgixLoader('https://images.unsplash.com')],
  selector: 'app-selectors-page',
  templateUrl: './selectors-page.html',
})
export class SelectorsPage {
  protected readonly calendarIcon = Calendar03Icon;
  protected readonly images = [
    { src: 'photo-1473116763249-2faaef81ccda', alt: 'Beach sunset' },
    { src: 'photo-1573843981267-be1999ff37cd', alt: 'Island sunset' },
    { src: 'photo-1506905925346-21bda4d32df4', alt: 'Mountains under the red sky' },
    { src: 'photo-1503803548695-c2a7b4a5b875', alt: 'Ocean sunset' },
  ];
}
