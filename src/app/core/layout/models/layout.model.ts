import { IconSvgObject } from '@hugeicons/angular';

export interface NavLink {
  label: string;
  path: string;
  icon?: IconSvgObject;
  children?: undefined;
}

export interface NavBranch {
  label: string;
  children: NavItem[];
  icon?: IconSvgObject;
  path?: undefined;
}

export type NavItem = NavLink | NavBranch;

export type NavRootItem = NavItem & { icon: IconSvgObject };

export interface NavGroup {
  label?: string;
  items: NavRootItem[];
}
