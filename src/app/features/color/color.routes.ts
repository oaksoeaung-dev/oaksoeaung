import { Routes } from '@angular/router';

export const colorRoutes: Routes = [
  {
    path: '',
    title: 'Color roles',
    loadComponent: () => import('./pages/color-page/color-page').then((m) => m.ColorPage),
  },
];
