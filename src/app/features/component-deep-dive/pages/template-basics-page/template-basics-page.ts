import { NgOptimizedImage, NgTemplateOutlet, provideImgixLoader } from '@angular/common';
import { Component } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { PlayIcon, SourceCodeIcon, Tag01Icon } from '@hugeicons/core-free-icons';
import { CardGrid } from '../../components/card-grid/card-grid';
import { CardTemplate } from '../../directives/card-template';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
    CardGrid,
    CardTemplate,
    HugeiconsIconComponent,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    NgOptimizedImage,
    NgTemplateOutlet,
  ],
  providers: [provideImgixLoader('https://images.unsplash.com')],
  selector: 'app-template-basics-page',
  templateUrl: './template-basics-page.html',
})
export class TemplateBasicsPage {
  protected readonly steps = [
    { label: 'Declare', icon: SourceCodeIcon },
    { label: 'Name', icon: Tag01Icon },
    { label: 'Render', icon: PlayIcon },
  ];
}
