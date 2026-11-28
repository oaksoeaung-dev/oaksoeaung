import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Alert02Icon } from '@hugeicons/core-free-icons';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [ColorExample, HugeiconsIconComponent],
  selector: 'app-color-error-container',
  templateUrl: './color-error-container.html',
})
export class ColorErrorContainer {
  protected readonly alertIcon = Alert02Icon;
}
