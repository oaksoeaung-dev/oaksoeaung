import {
  CheckmarkSquare02Icon,
  CursorPointer01Icon,
  CursorTextIcon,
  InputTextIcon,
  Layout01Icon,
  LabelIcon,
  LayoutTopIcon,
  ListViewIcon,
  ListSettingIcon,
  Loading03Icon,
  Menu01Icon,
  Message01Icon,
  Notification01Icon,
  PaintBoardIcon,
  RadioButtonIcon,
  Settings01Icon,
  SolidLine01Icon,
  Table01Icon,
  TaskEdit01Icon,
  TextFontIcon,
  UserIcon,
  WorkflowSquare01Icon,
} from '@hugeicons/core-free-icons';
import { NavGroup, NavItem, UserAccount } from './models/layout.model';

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Foundations',
    items: [
      { label: 'Typography', icon: TextFontIcon, path: '/foundations/typography' },
      { label: 'Color', icon: PaintBoardIcon, path: '/foundations/color' },
    ],
  },
  {
    label: 'Components',
    items: [
      { label: 'Badge', icon: LabelIcon, path: '/components/badge' },
      { label: 'Button', icon: CursorPointer01Icon, path: '/components/button' },
      { label: 'Card', icon: Layout01Icon, path: '/components/card' },
      { label: 'Data table', icon: Table01Icon, path: '/components/data-table' },
      { label: 'Dialog', icon: Message01Icon, path: '/components/dialog' },
      {
        label: 'Form field',
        icon: InputTextIcon,
        children: [
          { label: 'Input', icon: CursorTextIcon, path: '/components/form-field/input' },
          { label: 'Select', icon: ListViewIcon, path: '/components/form-field/select' },
          {
            label: 'Advance select',
            icon: ListSettingIcon,
            path: '/components/form-field/advance-select',
          },
          {
            label: 'Checkbox',
            icon: CheckmarkSquare02Icon,
            path: '/components/form-field/checkbox',
          },
          { label: 'Radio', icon: RadioButtonIcon, path: '/components/form-field/radio' },
        ],
      },
      { label: 'Loading bar', icon: SolidLine01Icon, path: '/components/loading-bar' },
      { label: 'Menu', icon: Menu01Icon, path: '/components/menu' },
      { label: 'Skeleton', icon: Loading03Icon, path: '/components/skeleton' },
      { label: 'Stepper', icon: WorkflowSquare01Icon, path: '/components/stepper' },
      { label: 'Tabs', icon: LayoutTopIcon, path: '/components/tabs' },
      { label: 'Toast', icon: Notification01Icon, path: '/components/toast' },
    ],
  },
  {
    label: 'Submission configuration',
    items: [{ label: 'Submission forms', icon: TaskEdit01Icon, path: '/submission-forms' }],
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
