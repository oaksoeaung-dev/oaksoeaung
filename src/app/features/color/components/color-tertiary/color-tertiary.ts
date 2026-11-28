import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Moon02Icon } from '@hugeicons/core-free-icons';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [ColorExample, HugeiconsIconComponent, MatSlideToggle],
  selector: 'app-color-tertiary',
  templateUrl: './color-tertiary.html',
})
export class ColorTertiary {
  protected readonly moonIcon = Moon02Icon;
}
