import { Routes } from '@angular/router';

export const foundationsRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'typography' },
  {
    path: 'typography',
    title: 'Typography',
    loadComponent: () =>
      import('./pages/typography-page/typography-page').then((m) => m.TypographyPage),
  },
  {
    path: 'color',
    title: 'Color',
    loadComponent: () => import('./pages/color-page/color-page').then((m) => m.ColorPage),
  },
];
