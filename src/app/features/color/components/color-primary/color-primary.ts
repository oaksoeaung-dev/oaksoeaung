import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { SentIcon } from '@hugeicons/core-free-icons';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatSlider, MatSliderThumb } from '@angular/material/slider';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [
    ColorExample,
    HugeiconsIconComponent,
    MatButton,
    MatCheckbox,
    MatProgressBar,
    MatRadioButton,
    MatRadioGroup,
    MatSlideToggle,
    MatSlider,
    MatSliderThumb,
    MatTab,
    MatTabGroup,
  ],
  selector: 'app-color-primary',
  templateUrl: './color-primary.html',
})
export class ColorPrimary {
  protected readonly sendIcon = SentIcon;
}
