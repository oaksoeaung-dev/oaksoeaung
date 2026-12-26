import { Routes } from '@angular/router';

export const componentsRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'button' },
  { path: 'form-field', pathMatch: 'full', redirectTo: 'form-field/input' },
  {
    path: 'badge',
    title: 'Badge',
    loadComponent: () => import('./pages/badge-page/badge-page').then((m) => m.BadgePage),
  },
  {
    path: 'button',
    title: 'Button',
    loadComponent: () => import('./pages/button-page/button-page').then((m) => m.ButtonPage),
  },
  {
    path: 'card',
    title: 'Card',
    loadComponent: () => import('./pages/card-page/card-page').then((m) => m.CardPage),
  },
  {
    path: 'data-table',
    title: 'Data table',
    loadComponent: () =>
      import('./pages/data-table-page/data-table-page').then((m) => m.DataTablePage),
  },
  {
    path: 'dialog',
    title: 'Dialog',
    loadComponent: () => import('./pages/dialog-page/dialog-page').then((m) => m.DialogPage),
  },
  {
    path: 'form-field/input',
    title: 'Input',
    loadComponent: () => import('./pages/input-page/input-page').then((m) => m.InputPage),
  },
  {
    path: 'form-field/select',
    title: 'Select',
    loadComponent: () => import('./pages/select-page/select-page').then((m) => m.SelectPage),
  },
  {
    path: 'form-field/advance-select',
    title: 'Advance select',
    loadComponent: () =>
      import('./pages/advance-select-page/advance-select-page').then((m) => m.AdvanceSelectPage),
  },
  {
    path: 'form-field/checkbox',
    title: 'Checkbox',
    loadComponent: () => import('./pages/checkbox-page/checkbox-page').then((m) => m.CheckboxPage),
  },
  {
    path: 'form-field/radio',
    title: 'Radio',
    loadComponent: () => import('./pages/radio-page/radio-page').then((m) => m.RadioPage),
  },
  {
    path: 'loading-bar',
    title: 'Loading bar',
    loadComponent: () =>
      import('./pages/loading-bar-page/loading-bar-page').then((m) => m.LoadingBarPage),
  },
  {
    path: 'menu',
    title: 'Menu',
    loadComponent: () => import('./pages/menu-page/menu-page').then((m) => m.MenuPage),
  },
  {
    path: 'skeleton',
    title: 'Skeleton',
    loadComponent: () => import('./pages/skeleton-page/skeleton-page').then((m) => m.SkeletonPage),
  },
  {
    path: 'stepper',
    title: 'Stepper',
    loadComponent: () => import('./pages/stepper-page/stepper-page').then((m) => m.StepperPage),
  },
  {
    path: 'tabs',
    title: 'Tabs',
    loadComponent: () => import('./pages/tabs-page/tabs-page').then((m) => m.TabsPage),
  },
  {
    path: 'toast',
    title: 'Toast',
    loadComponent: () => import('./pages/toast-page/toast-page').then((m) => m.ToastPage),
  },
];
