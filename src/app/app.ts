import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  Analytics01Icon,
  Calendar03Icon,
  DashboardSquare01Icon,
  Folder01Icon,
  HelpCircleIcon,
  Mail01Icon,
  Settings01Icon,
  UserGroupIcon,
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
            { label: 'Traffic', path: '/analytics/traffic' },
            { label: 'Conversions', path: '/analytics/conversions' },
            {
              label: 'Reports',
              children: [
                { label: 'Weekly', path: '/analytics/reports/weekly' },
                { label: 'Monthly', path: '/analytics/reports/monthly' },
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
              children: [
                {
                  label: 'Frontend',
                  children: [
                    {
                      label: 'Components',
                      children: [
                        { label: 'Buttons', path: '/projects/website/frontend/components/buttons' },
                        { label: 'Forms', path: '/projects/website/frontend/components/forms' },
                      ],
                    },
                    { label: 'Pages', path: '/projects/website/frontend/pages' },
                  ],
                },
                { label: 'Backend', path: '/projects/website/backend' },
              ],
            },
            { label: 'Mobile app', path: '/projects/mobile-app' },
          ],
        },
        {
          label: 'Team',
          icon: UserGroupIcon,
          children: [
            { label: 'Members', path: '/team/members' },
            { label: 'Roles', path: '/team/roles' },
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
