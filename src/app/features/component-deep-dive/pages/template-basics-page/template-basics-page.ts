import { NgOptimizedImage, NgTemplateOutlet, provideImgixLoader } from '@angular/common';
import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { LayoutTemplateIcon, PlayIcon, SourceCodeIcon, Tag01Icon } from '@hugeicons/core-free-icons';

@Component({
  selector: 'app-template-basics-page',
  templateUrl: './template-basics-page.html',
  imports: [HugeiconsIconComponent, NgOptimizedImage, NgTemplateOutlet],
  providers: [provideImgixLoader('https://images.unsplash.com')],
})
export class TemplateBasicsPage {
  protected readonly headerImage = 'photo-1519681393784-d120267933ba';

  protected readonly templateIcon = LayoutTemplateIcon;

  protected readonly steps = [
    { label: 'Declare', icon: SourceCodeIcon },
    { label: 'Name', icon: Tag01Icon },
    { label: 'Render', icon: PlayIcon },
  ];
}
