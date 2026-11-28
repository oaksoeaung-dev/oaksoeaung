import { IconSvgObject } from '@hugeicons/angular';

export interface NavLink {
  label: string;
  icon: IconSvgObject;
  path: string;
  children?: undefined;
}

export interface NavBranch {
  label: string;
  icon: IconSvgObject;
  children: NavItem[];
  path?: undefined;
}

export type NavItem = NavLink | NavBranch;

export interface NavGroup {
  label?: string;
  items: NavItem[];
}
