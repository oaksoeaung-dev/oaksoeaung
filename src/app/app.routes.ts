import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'components/button' },
  {
    path: 'foundations',
    loadChildren: () =>
      import('./features/foundations/foundations.routes').then((m) => m.foundationsRoutes),
  },
  {
    path: 'components',
    loadChildren: () =>
      import('./features/components/components.routes').then((m) => m.componentsRoutes),
  },
  {
    path: 'submission-forms',
    loadChildren: () =>
      import('./features/submission-form/submission-form.routes').then(
        (m) => m.submissionFormRoutes,
      ),
  },
  {
    path: '**',
    loadChildren: () => import('./core/layout/layout.routes').then((m) => m.layoutRoutes),
  },
];
