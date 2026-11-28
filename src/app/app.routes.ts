import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'typography' },
  {
    path: 'typography',
    loadChildren: () =>
      import('./features/typography/typography.routes').then((m) => m.typographyRoutes),
  },
];
