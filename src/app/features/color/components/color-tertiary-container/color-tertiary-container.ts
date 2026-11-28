import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { BulbIcon, Search01Icon } from '@hugeicons/core-free-icons';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [ColorExample, HugeiconsIconComponent],
  selector: 'app-color-tertiary-container',
  templateUrl: './color-tertiary-container.html',
})
export class ColorTertiaryContainer {
  protected readonly bulbIcon = BulbIcon;
  protected readonly searchIcon = Search01Icon;
}
