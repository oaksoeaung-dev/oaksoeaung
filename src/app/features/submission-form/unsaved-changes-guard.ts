import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CanDeactivateFn } from '@angular/router';
import { map } from 'rxjs';
import { ConfirmDialog } from '../../shared/components/confirm-dialog/confirm-dialog';
import { ConfirmDialogData } from '../../shared/models/confirm-dialog.model';
import { CONFIRM_DIALOG } from '../../shared/utils/dialog.utils';
import { HasUnsavedChanges } from './models/submission-form-editor.model';

const QUESTION: ConfirmDialogData = {
  title: 'Leave without saving?',
  message: 'What you changed in this form has not been saved, and will be lost.',
  confirmLabel: 'Discard changes',
  dismissLabel: 'Keep editing',
};

export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) => {
  if (!component.hasUnsavedChanges()) {
    return true;
  }
  return inject(MatDialog)
    .open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
      ...CONFIRM_DIALOG,
      data: QUESTION,
    })
    .afterClosed()
    .pipe(map((confirmed) => confirmed === true));
};
