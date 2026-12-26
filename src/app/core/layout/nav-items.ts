import { Settings01Icon, UserIcon } from '@hugeicons/core-free-icons';
import { NavGroup, NavItem, UserAccount } from './models/layout.model';

export const NAV_GROUPS: NavGroup[] = [];

export const ACCOUNT_ITEMS: NavItem[] = [
  { label: 'Profile', icon: UserIcon },
  { label: 'Settings', icon: Settings01Icon },
];

export const ACCOUNT: UserAccount = {
  name: 'Oak Soe Aung',
  email: 'oaksoeaung.dev@gmail.com',
};
