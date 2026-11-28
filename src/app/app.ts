import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  Analytics01Icon,
  Calendar01Icon,
  Calendar02Icon,
  Calendar03Icon,
  ChartLineData01Icon,
  CodeIcon,
  ComponentIcon,
  CursorPointer01Icon,
  DashboardSquare01Icon,
  DatabaseIcon,
  Exchange01Icon,
  File01Icon,
  File02Icon,
  Folder01Icon,
  Globe02Icon,
  HelpCircleIcon,
  InputTextIcon,
  Mail01Icon,
  Settings01Icon,
  SmartPhone01Icon,
  UserGroupIcon,
  UserMultipleIcon,
  UserShield01Icon,
} from '@hugeicons/core-free-icons';
import { AppShell } from './core/layout/components/app-shell/app-shell';
import { NavGroup } from './core/layout/models/layout.model';

@Component({
  imports: [AppShell, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  host: { class: 'block h-full' },
})
export class App {
  protected readonly navGroups: NavGroup[] = [
    {
      label: 'Overview',
      items: [
        { label: 'Dashboard', path: '/dashboard', icon: DashboardSquare01Icon },
        {
          label: 'Analytics',
          icon: Analytics01Icon,
          children: [
            { label: 'Traffic', path: '/analytics/traffic', icon: ChartLineData01Icon },
            { label: 'Conversions', path: '/analytics/conversions', icon: Exchange01Icon },
            {
              label: 'Reports',
              icon: File01Icon,
              children: [
                { label: 'Weekly', path: '/analytics/reports/weekly', icon: Calendar01Icon },
                { label: 'Monthly', path: '/analytics/reports/monthly', icon: Calendar02Icon },
              ],
            },
          ],
        },
      ],
    },
    {
      label: 'Workspace',
      items: [
        {
          label: 'Projects',
          icon: Folder01Icon,
          children: [
            {
              label: 'Website',
              icon: Globe02Icon,
              children: [
                {
                  label: 'Frontend',
                  icon: CodeIcon,
                  children: [
                    {
                      label: 'Components',
                      icon: ComponentIcon,
                      children: [
                        {
                          label: 'Buttons',
                          path: '/projects/website/frontend/components/buttons',
                          icon: CursorPointer01Icon,
                        },
                        {
                          label: 'Forms',
                          path: '/projects/website/frontend/components/forms',
                          icon: InputTextIcon,
                        },
                      ],
                    },
                    { label: 'Pages', path: '/projects/website/frontend/pages', icon: File02Icon },
                  ],
                },
                { label: 'Backend', path: '/projects/website/backend', icon: DatabaseIcon },
              ],
            },
            { label: 'Mobile app', path: '/projects/mobile-app', icon: SmartPhone01Icon },
          ],
        },
        {
          label: 'Team',
          icon: UserGroupIcon,
          children: [
            { label: 'Members', path: '/team/members', icon: UserMultipleIcon },
            { label: 'Roles', path: '/team/roles', icon: UserShield01Icon },
          ],
        },
        { label: 'Calendar', path: '/calendar', icon: Calendar03Icon },
        { label: 'Inbox', path: '/inbox', icon: Mail01Icon },
      ],
    },
  ];

  protected readonly footerNavGroups: NavGroup[] = [
    {
      items: [
        { label: 'Settings', path: '/settings', icon: Settings01Icon },
        { label: 'Help', path: '/help', icon: HelpCircleIcon },
      ],
    },
  ];
}
