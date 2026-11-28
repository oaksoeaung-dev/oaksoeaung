import { Routes } from '@angular/router';

export const typographyRoutes: Routes = [
  {
    path: '',
    title: 'Typography',
    loadComponent: () =>
      import('./pages/typography-page/typography-page').then((m) => m.TypographyPage),
  },
];
