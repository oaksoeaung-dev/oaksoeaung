import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'component-deep-dive' },
  {
    path: 'component-deep-dive',
    loadChildren: () =>
      import('./features/component-deep-dive/component-deep-dive.routes').then(
        (m) => m.componentDeepDiveRoutes,
      ),
  },
  {
    path: 'typography',
    loadChildren: () =>
      import('./features/typography/typography.routes').then((m) => m.typographyRoutes),
  },
  {
    path: '**',
    loadChildren: () => import('./core/layout/layout.routes').then((m) => m.layoutRoutes),
  },
];
