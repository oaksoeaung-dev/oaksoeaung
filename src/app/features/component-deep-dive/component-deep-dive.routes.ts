import { Routes } from '@angular/router';

export const componentDeepDiveRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'directives' },
  {
    path: 'directives',
    title: 'Directives',
    loadComponent: () =>
      import('./pages/directives-page/directives-page').then((m) => m.DirectivesPage),
  },
  {
    path: 'content-projection',
    title: 'Content projection',
    loadComponent: () =>
      import('./pages/content-projection-page/content-projection-page').then(
        (m) => m.ContentProjectionPage,
      ),
  },
  { path: 'templates', pathMatch: 'full', redirectTo: 'templates/template-basics' },
  {
    path: 'templates/template-basics',
    title: 'Template basics',
    loadComponent: () =>
      import('./pages/template-basics-page/template-basics-page').then((m) => m.TemplateBasicsPage),
  },
  { path: 'practices', pathMatch: 'full', redirectTo: 'practices/mouse-tracker' },
  {
    path: 'practices/mouse-tracker',
    title: 'Mouse tracker',
    loadComponent: () =>
      import('./pages/mouse-tracker-page/mouse-tracker-page').then((m) => m.MouseTrackerPage),
  },
  {
    path: 'practices/selectors',
    title: 'Selectors',
    loadComponent: () =>
      import('./pages/selectors-page/selectors-page').then((m) => m.SelectorsPage),
  },
  {
    path: 'practices/item-selector',
    title: 'Item selector',
    loadComponent: () =>
      import('./pages/item-selector-page/item-selector-page').then((m) => m.ItemSelectorPage),
  },
];
