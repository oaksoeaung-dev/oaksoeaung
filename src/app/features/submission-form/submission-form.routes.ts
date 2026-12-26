import { Routes } from '@angular/router';
import { unsavedChangesGuard } from './unsaved-changes-guard';

const loadEditor = () =>
  import('./pages/submission-form-page/submission-form-page').then((m) => m.SubmissionFormPage);

export const submissionFormRoutes: Routes = [
  {
    path: '',
    title: 'Submission forms',
    loadComponent: () =>
      import('./pages/submission-forms-page/submission-forms-page').then(
        (m) => m.SubmissionFormsPage,
      ),
  },
  {
    path: 'new',
    title: 'New submission form',
    canDeactivate: [unsavedChangesGuard],
    loadComponent: loadEditor,
  },
  {
    path: ':id',
    title: 'Edit submission form',
    canDeactivate: [unsavedChangesGuard],
    loadComponent: loadEditor,
  },
];
