import { Component, inject, signal } from '@angular/core';
import {
  form,
  FormField,
  maxLength,
  pattern,
  required,
  validate,
} from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { CloneFormDialogData, CloneFormRequest } from '../../models/submission-form-editor.model';
import {
  FORM_CODE_MAX_LENGTH,
  FORM_CODE_PATTERN,
  FORM_NAME_MAX_LENGTH,
  takenBy,
} from '../../utils/submission-form-editor.utils';

@Component({
  imports: [
    FormField,
    LabeledField,
    MatButton,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
    MatError,
    MatFormField,
    MatInput,
  ],
  selector: 'app-clone-form-dialog',
  templateUrl: './clone-form-dialog.html',
})
export class CloneFormDialog {
  readonly #ref = inject<MatDialogRef<CloneFormDialog, CloneFormRequest>>(MatDialogRef);

  protected readonly data = inject<CloneFormDialogData>(MAT_DIALOG_DATA);
  protected readonly model = signal({ name: `${this.data.form.name} copy`, formCode: '' });

  protected readonly fields = form(this.model, (path) => {
    required(path.name, { message: 'Enter a form name.' });
    maxLength(path.name, FORM_NAME_MAX_LENGTH, {
      message: `Use ${FORM_NAME_MAX_LENGTH} characters or fewer.`,
    });
    validate(path.name, ({ value }) => {
      const taken = takenBy(value(), (other) => other.name, this.data.existing, null);
      return taken
        ? { kind: 'unique', message: `Another form is already called "${taken.name}".` }
        : undefined;
    });
    required(path.formCode, { message: 'Enter a form code.' });
    maxLength(path.formCode, FORM_CODE_MAX_LENGTH, {
      message: `Use ${FORM_CODE_MAX_LENGTH} characters or fewer.`,
    });
    pattern(path.formCode, FORM_CODE_PATTERN, {
      message: 'Use letters, numbers, hyphens and underscores only.',
    });
    validate(path.formCode, ({ value }) => {
      const taken = takenBy(value(), (other) => other.formCode, this.data.existing, null);
      return taken
        ? { kind: 'unique', message: `${taken.formCode} is already the code of "${taken.name}".` }
        : undefined;
    });
  });

  protected save(event: Event): void {
    event.preventDefault();
    this.fields().markAsTouched();
    this.fields().errorSummary()[0]?.fieldTree().focusBoundControl();
    if (this.fields().valid()) {
      const { name, formCode } = this.model();
      this.#ref.close({ name: name.trim(), formCode: formCode.trim() });
    }
  }
}
