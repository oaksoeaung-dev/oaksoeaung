import { Component, signal } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  Home01Icon,
  InboxIcon,
  Settings02Icon,
  ShoppingCart01Icon,
} from '@hugeicons/core-free-icons';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatActionList, MatListItem, MatListItemIcon } from '@angular/material/list';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [
    ColorExample,
    HugeiconsIconComponent,
    MatActionList,
    MatButton,
    MatButtonToggle,
    MatButtonToggleGroup,
    MatListItem,
    MatListItemIcon,
  ],
  selector: 'app-color-secondary-container',
  templateUrl: './color-secondary-container.html',
})
export class ColorSecondaryContainer {
  protected readonly cartIcon = ShoppingCart01Icon;

  protected readonly navItems = [
    { label: 'Home', icon: Home01Icon },
    { label: 'Inbox', icon: InboxIcon },
    { label: 'Settings', icon: Settings02Icon },
  ];
  protected readonly selectedNav = signal('Home');
}
