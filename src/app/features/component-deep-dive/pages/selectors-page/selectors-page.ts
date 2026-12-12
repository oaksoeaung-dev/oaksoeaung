import { NgOptimizedImage, provideImgixLoader } from '@angular/common';
import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Calendar03Icon } from '@hugeicons/core-free-icons';
import { Capitalize } from '../../directives/capitalize';
import { ImageTooltip } from '../../directives/image-tooltip';

@Component({
  imports: [
    NgOptimizedImage,
    MatButton,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    HugeiconsIconComponent,
    Capitalize,
    ImageTooltip,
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
