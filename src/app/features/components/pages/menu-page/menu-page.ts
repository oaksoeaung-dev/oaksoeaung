import { Component } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import {
  MatContextMenuTrigger,
  MatMenu,
  MatMenuItem,
  MatMenuTrigger,
} from '@angular/material/menu';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  Archive02Icon,
  ClipboardPasteIcon,
  Copy01Icon,
  Delete02Icon,
  Edit02Icon,
  File01Icon,
  MoreVerticalIcon,
  PrinterIcon,
  Scissor01Icon,
} from '@hugeicons/core-free-icons';
import { NestedMenu } from '../../components/nested-menu/nested-menu';
import { MenuAction, MenuNode, MenuPlacement } from '../../models/menu.model';

@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [
    HugeiconsIconComponent,
    MatButton,
    MatContextMenuTrigger,
    MatIconButton,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatTooltip,
    NestedMenu,
  ],
  selector: 'app-menu-page',
  templateUrl: './menu-page.html',
})
export class MenuPage {
  protected readonly moreIcon = MoreVerticalIcon;
  protected readonly fileIcon = File01Icon;

  protected readonly itemActions: MenuAction[] = [
    { label: 'Edit', icon: Edit02Icon },
    { label: 'Duplicate', icon: Copy01Icon },
    { label: 'Archive', icon: Archive02Icon, disabled: true },
    { label: 'Delete', icon: Delete02Icon },
  ];

  protected readonly fileActions: MenuAction[] = [
    { label: 'Cut', icon: Scissor01Icon },
    { label: 'Copy', icon: Copy01Icon },
    { label: 'Paste', icon: ClipboardPasteIcon },
    { label: 'Print', icon: PrinterIcon },
  ];

  protected readonly placements: MenuPlacement[] = [
    { label: 'Above', x: 'after', y: 'above' },
    { label: 'Below', x: 'after', y: 'below' },
    { label: 'Before', x: 'before', y: 'below' },
    { label: 'After', x: 'after', y: 'below' },
  ];

  protected readonly categories: MenuNode[] = [
    {
      label: 'Furniture',
      children: [
        {
          label: 'Desks',
          children: [{ label: 'Standing' }, { label: 'Writing' }, { label: 'Corner' }],
        },
        { label: 'Chairs' },
        { label: 'Bookshelves' },
      ],
    },
    {
      label: 'Lighting',
      children: [
        { label: 'Desk lamps' },
        { label: 'Floor lamps' },
        { label: 'Pendant lights', disabled: true },
      ],
    },
    {
      label: 'Storage',
      children: [
        { label: 'Filing cabinets' },
        { label: 'Storage boxes' },
        { label: 'Drawer units' },
      ],
    },
    { label: 'Accessories' },
  ];
}
