import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Add01Icon, Edit02Icon } from '@hugeicons/core-free-icons';
import { MatFabButton } from '@angular/material/button';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [ColorExample, HugeiconsIconComponent, MatFabButton],
  selector: 'app-color-primary-container',
  templateUrl: './color-primary-container.html',
})
export class ColorPrimaryContainer {
  protected readonly addIcon = Add01Icon;
  protected readonly editIcon = Edit02Icon;

  protected readonly plans = [
    { name: 'Basic', price: '$4', recommended: false },
    { name: 'Family', price: '$9', recommended: true },
  ];
}
