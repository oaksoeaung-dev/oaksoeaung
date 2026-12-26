import {
  CheckListIcon,
  Cursor01Icon,
  Dumbbell01Icon,
  Layers01Icon,
  LayoutTemplateIcon,
  MagicWand01Icon,
  Settings01Icon,
  SourceCodeIcon,
  Target02Icon,
  TextFontIcon,
  UserIcon,
} from '@hugeicons/core-free-icons';
import { NavGroup, NavItem, UserAccount } from './models/layout.model';

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Design system',
    items: [{ label: 'Typography', icon: TextFontIcon, path: '/typography' }],
  },
  {
    label: 'Component deep dive',
    items: [
      { label: 'Directives', icon: MagicWand01Icon, path: '/component-deep-dive/directives' },
      {
        label: 'Content projection',
        icon: Layers01Icon,
        path: '/component-deep-dive/content-projection',
      },
      {
        label: 'Templates',
        icon: LayoutTemplateIcon,
        children: [
          {
            label: 'Template basics',
            icon: SourceCodeIcon,
            path: '/component-deep-dive/templates/template-basics',
          },
        ],
      },
      {
        label: 'Practices',
        icon: Dumbbell01Icon,
        children: [
          {
            label: 'Mouse tracker',
            icon: Cursor01Icon,
            path: '/component-deep-dive/practices/mouse-tracker',
          },
          {
            label: 'Selectors',
            icon: Target02Icon,
            path: '/component-deep-dive/practices/selectors',
          },
          {
            label: 'Item selector',
            icon: CheckListIcon,
            path: '/component-deep-dive/practices/item-selector',
          },
        ],
      },
    ],
  },
];

export const ACCOUNT_ITEMS: NavItem[] = [
  { label: 'Profile', icon: UserIcon },
  { label: 'Settings', icon: Settings01Icon },
];

export const ACCOUNT: UserAccount = {
  name: 'Oak Soe Aung',
  email: 'oaksoeaung.dev@gmail.com',
};
