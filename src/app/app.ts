import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PaintBoardIcon, TextFontIcon } from '@hugeicons/core-free-icons';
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
      label: 'Foundations',
      items: [
        { label: 'Color', path: '/color', icon: PaintBoardIcon },
        { label: 'Typography', path: '/typography', icon: TextFontIcon },
      ],
    },
  ];
  protected readonly footerNavGroups: NavGroup[] = [];
}
