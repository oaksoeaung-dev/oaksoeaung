import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  BookOpen01Icon,
  Briefcase01Icon,
  CheckListIcon,
  CodeIcon,
  Cursor01Icon,
  Dumbbell01Icon,
  File01Icon,
  Folder01Icon,
  GithubIcon,
  Globe02Icon,
  Home01Icon,
  Layers01Icon,
  LayoutTemplateIcon,
  MagicWand01Icon,
  Mail01Icon,
  PaintBoardIcon,
  SmartPhone01Icon,
  SourceCodeIcon,
  Target02Icon,
  TextFontIcon,
  UserIcon,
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
      label: 'Portfolio',
      items: [
        { label: 'Home', path: '/home', icon: Home01Icon },
        { label: 'About', path: '/about', icon: UserIcon },
        {
          label: 'Projects',
          icon: Folder01Icon,
          children: [
            { label: 'Web apps', path: '/projects/web', icon: Globe02Icon },
            { label: 'Mobile apps', path: '/projects/mobile', icon: SmartPhone01Icon },
            { label: 'Open source', path: '/projects/open-source', icon: GithubIcon },
          ],
        },
        { label: 'Experience', path: '/experience', icon: Briefcase01Icon },
        { label: 'Skills', path: '/skills', icon: CodeIcon },
      ],
    },
    {
      label: 'More',
      items: [
        { label: 'Blog', path: '/blog', icon: BookOpen01Icon },
        { label: 'Resume', path: '/resume', icon: File01Icon },
        { label: 'Contact', path: '/contact', icon: Mail01Icon },
      ],
    },
    {
      label: 'Design system',
      items: [
        { label: 'Color', path: '/color', icon: PaintBoardIcon },
        { label: 'Typography', path: '/typography', icon: TextFontIcon },
      ],
    },
    {
      label: 'Component deep dive',
      items: [
        { label: 'Directives', path: '/component-deep-dive/directives', icon: MagicWand01Icon },
        {
          label: 'Content projection',
          path: '/component-deep-dive/content-projection',
          icon: Layers01Icon,
        },
        {
          label: 'Templates',
          icon: LayoutTemplateIcon,
          children: [
            {
              label: 'Template basics',
              path: '/component-deep-dive/templates/template-basics',
              icon: SourceCodeIcon,
            },
          ],
        },
        {
          label: 'Practices',
          icon: Dumbbell01Icon,
          children: [
            {
              label: 'Mouse tracker',
              path: '/component-deep-dive/practices/mouse-tracker',
              icon: Cursor01Icon,
            },
            {
              label: 'Selectors',
              path: '/component-deep-dive/practices/selectors',
              icon: Target02Icon,
            },
            {
              label: 'Item selector',
              path: '/component-deep-dive/practices/item-selector',
              icon: CheckListIcon,
            },
          ],
        },
      ],
    },
  ];
  protected readonly footerNavGroups: NavGroup[] = [];
}
