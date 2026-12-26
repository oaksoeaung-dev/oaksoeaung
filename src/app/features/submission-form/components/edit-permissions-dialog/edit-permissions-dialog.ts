import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButton, MatIconButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Cancel01Icon } from '@hugeicons/core-free-icons';
import { filter } from 'rxjs';
import { Toaster } from '../../../../core/notifications/toaster';
import { ConfirmDialog } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { ConfirmDialogData } from '../../../../shared/models/confirm-dialog.model';
import { CONFIRM_DIALOG } from '../../../../shared/utils/dialog.utils';
import {
  EditPermissionsDialogData,
  FormRolePermission,
} from '../../models/submission-form-editor.model';
import { SubmissionFormsApi } from '../../submission-forms-api';
import { FormPermissions } from '../form-permissions/form-permissions';

const DISCARD: ConfirmDialogData = {
  title: 'Discard these changes?',
  message: 'The permissions will stay as they were.',
  confirmLabel: 'Discard changes',
  dismissLabel: 'Keep editing',
};

@Component({
  imports: [
    FormPermissions,
    HugeiconsIconComponent,
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatIconButton,
    MatProgressSpinner,
    MatTooltip,
  ],
  selector: 'app-edit-permissions-dialog',
  templateUrl: './edit-permissions-dialog.html',
})
export class EditPermissionsDialog {
  readonly #ref = inject<MatDialogRef<EditPermissionsDialog, boolean>>(MatDialogRef);
  readonly #dialog = inject(MatDialog);
  readonly #api = inject(SubmissionFormsApi);
  readonly #toaster = inject(Toaster);

  protected readonly data = inject<EditPermissionsDialogData>(MAT_DIALOG_DATA);
  protected readonly closeIcon = Cancel01Icon;
  protected readonly title = `Permissions for ${this.data.form.name}`;

  protected readonly permissions = signal<FormRolePermission[]>(this.data.permissions);
  protected readonly saving = signal(false);

  readonly #original = JSON.stringify(this.data.permissions);
  protected readonly changed = computed(
    () => JSON.stringify(this.permissions()) !== this.#original,
  );

  constructor() {
    this.#ref
      .keydownEvents()
      .pipe(
        filter((event) => event.key === 'Escape'),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.requestClose());
    this.#ref
      .backdropClick()
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.requestClose());
  }

  protected requestClose(): void {
    if (this.saving()) {
      return;
    }
    if (!this.changed()) {
      this.#ref.close(false);
      return;
    }
    this.#dialog
      .open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
        ...CONFIRM_DIALOG,
        data: DISCARD,
        backdropClass: 'cdk-overlay-transparent-backdrop',
      })
      .afterClosed()
      .subscribe((discard) => {
        if (discard) {
          this.#ref.close(false);
        }
      });
  }

  protected save(event: Event): void {
    event.preventDefault();
    if (this.saving() || !this.changed()) {
      return;
    }
    this.saving.set(true);
    this.#api.savePermissions(this.data.form.id, this.permissions()).subscribe({
      next: () => {
        this.#toaster.success('Permissions saved', { description: this.data.form.name });
        this.#ref.close(true);
      },
      error: () => {
        this.saving.set(false);
        this.#toaster.error('The permissions were not saved', {
          description: 'Try again in a moment.',
        });
      },
    });
  }
}
