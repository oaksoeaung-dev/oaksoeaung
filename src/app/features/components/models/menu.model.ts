import { IconSvgObject } from '@hugeicons/angular';

export interface MenuAction {
  label: string;
  icon?: IconSvgObject;
  disabled?: boolean;
}

export interface MenuNode {
  label: string;
  disabled?: boolean;
  children?: MenuNode[];
}

export interface MenuPlacement {
  label: string;
  x: 'before' | 'after';
  y: 'above' | 'below';
}
