import { NgOptimizedImage, NgTemplateOutlet, provideImgixLoader } from '@angular/common';
import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { PlayIcon, SourceCodeIcon, Tag01Icon } from '@hugeicons/core-free-icons';
import { CardGrid } from '../../components/card-grid/card-grid';
import { CardTemplate } from '../../directives/card-template';

@Component({
  selector: 'app-template-basics-page',
  templateUrl: './template-basics-page.html',
  imports: [HugeiconsIconComponent, NgOptimizedImage, NgTemplateOutlet, CardGrid, CardTemplate],
  providers: [provideImgixLoader('https://images.unsplash.com')],
})
export class TemplateBasicsPage {
  protected readonly steps = [
    { label: 'Declare', icon: SourceCodeIcon },
    { label: 'Name', icon: Tag01Icon },
    { label: 'Render', icon: PlayIcon },
  ];
}
