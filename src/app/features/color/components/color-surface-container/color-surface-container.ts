import { Component, inject } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  Copy01Icon,
  Delete02Icon,
  Download01Icon,
  Edit02Icon,
  Home01Icon,
  InboxIcon,
  Settings02Icon,
} from '@hugeicons/core-free-icons';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatOption, MatSelect } from '@angular/material/select';
import { ColorDialog } from '../color-dialog/color-dialog';
import { ColorExample } from '../color-example/color-example';

@Component({
  imports: [
    ColorExample,
    HugeiconsIconComponent,
    MatButton,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatFormField,
    MatLabel,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatOption,
    MatSelect,
  ],
  selector: 'app-color-surface-container',
  templateUrl: './color-surface-container.html',
})
export class ColorSurfaceContainer {
  private readonly dialog = inject(MatDialog);

  protected readonly navItems = [
    { label: 'Home', icon: Home01Icon },
    { label: 'Inbox', icon: InboxIcon },
    { label: 'Settings', icon: Settings02Icon },
  ];

  protected readonly menuItems = [
    { label: 'Edit', icon: Edit02Icon },
    { label: 'Duplicate', icon: Copy01Icon },
    { label: 'Download', icon: Download01Icon },
    { label: 'Delete', icon: Delete02Icon },
  ];

  protected readonly countries = ['Myanmar', 'Singapore', 'Thailand', 'Japan'];

  protected openDialog(): void {
    this.dialog.open(ColorDialog);
  }
}
