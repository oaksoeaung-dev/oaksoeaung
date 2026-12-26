import { Component, input, viewChild } from '@angular/core';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MenuNode } from '../../models/menu.model';

@Component({
  imports: [MatMenu, MatMenuItem, MatMenuTrigger],
  selector: 'app-nested-menu',
  templateUrl: './nested-menu.html',
})
export class NestedMenu {
  readonly nodes = input.required<MenuNode[]>();

  readonly menu = viewChild.required(MatMenu);
}
