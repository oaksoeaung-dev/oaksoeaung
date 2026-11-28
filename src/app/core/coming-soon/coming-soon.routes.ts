import { Routes } from '@angular/router';

export const comingSoonRoutes: Routes = [
  {
    path: '',
    title: 'Coming soon',
    loadComponent: () =>
      import('./pages/coming-soon-page/coming-soon-page').then((m) => m.ComingSoonPage),
  },
];
