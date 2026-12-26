import { PaintBoardIcon, Settings01Icon, TextFontIcon, UserIcon } from '@hugeicons/core-free-icons';
import { NavGroup, NavItem, UserAccount } from './models/layout.model';

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Foundations',
    items: [
      { label: 'Typography', icon: TextFontIcon, path: '/foundations/typography' },
      { label: 'Color', icon: PaintBoardIcon, path: '/foundations/color' },
    ],
  },
];

export const ACCOUNT_ITEMS: NavItem[] = [
  { label: 'Profile', icon: UserIcon },
  { label: 'Settings', icon: Settings01Icon },
];

export const ACCOUNT: UserAccount = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
};
