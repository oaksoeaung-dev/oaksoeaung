import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'typography',
    loadChildren: () =>
      import('./features/typography/typography.routes').then((m) => m.typographyRoutes),
  },
  {
    path: 'color',
    loadChildren: () => import('./features/color/color.routes').then((m) => m.colorRoutes),
  },
  {
    path: '**',
    loadChildren: () =>
      import('./core/coming-soon/coming-soon.routes').then((m) => m.comingSoonRoutes),
  },
];
