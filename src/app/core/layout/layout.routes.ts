import { Routes } from '@angular/router';

export const layoutRoutes: Routes = [
  {
    path: '',
    title: 'Page not found',
    loadComponent: () =>
      import('./pages/not-found-page/not-found-page').then((m) => m.NotFoundPage),
  },
];
