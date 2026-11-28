import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { AlertCircleIcon, Edit02Icon, ShoppingCart01Icon } from '@hugeicons/core-free-icons';
import { MatButton, MatFabButton } from '@angular/material/button';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardTitle,
} from '@angular/material/card';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [
    ColorExample,
    HugeiconsIconComponent,
    MatButton,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatFabButton,
  ],
  selector: 'app-color-emphasis',
  templateUrl: './color-emphasis.html',
})
export class ColorEmphasis {
  protected readonly alertIcon = AlertCircleIcon;
  protected readonly cartIcon = ShoppingCart01Icon;
  protected readonly editIcon = Edit02Icon;

  protected readonly orderLines = [
    { item: 'Wireless earbuds', price: '$89.00' },
    { item: 'Charging case', price: '$19.00' },
    { item: 'Shipping', price: '$4.99' },
  ];

  protected readonly screenRanks = [
    { action: 'Place order', level: 'High', role: 'Filled button, primary' },
    { action: 'Edit cart', level: 'Medium', role: 'Outlined button, outline' },
    { action: 'Cancel', level: 'Low', role: 'Text button, primary text' },
  ];
}
