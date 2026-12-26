import { IconSvgObject } from '@hugeicons/angular';

export interface NavItem {
  label: string;
  icon?: IconSvgObject;
  path?: string;
  badge?: string;
  expanded?: boolean;
  children?: NavItem[];
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export interface UserAccount {
  name: string;
  email: string;
}
