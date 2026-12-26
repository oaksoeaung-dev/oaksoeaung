import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'foundations' },
  {
    path: 'foundations',
    loadChildren: () =>
      import('./features/foundations/foundations.routes').then((m) => m.foundationsRoutes),
  },
  {
    path: '**',
    loadChildren: () => import('./core/layout/layout.routes').then((m) => m.layoutRoutes),
  },
];
