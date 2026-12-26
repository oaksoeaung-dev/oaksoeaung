import { Component, computed, inject, signal } from '@angular/core';
import {
  form,
  FormField,
  maxLength,
  required,
  requiredError,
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
import { RenameDialogData } from '../../models/dialog.model';

const NAME_MAX_LENGTH = 40;
const NAME_REQUIRED = 'Enter a name.';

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
  selector: 'app-rename-dialog',
  templateUrl: './rename-dialog.html',
})
export class RenameDialog {
  readonly #ref = inject<MatDialogRef<RenameDialog, string>>(MatDialogRef);
  readonly #data = inject<RenameDialogData>(MAT_DIALOG_DATA);

  protected readonly model = signal({ name: this.#data.name });

  protected readonly fields = form(this.model, (path) => {
    required(path.name, { message: NAME_REQUIRED });
    validate(path.name, ({ value }) =>
      value().trim() === '' ? requiredError({ message: NAME_REQUIRED }) : undefined,
    );
    maxLength(path.name, NAME_MAX_LENGTH, {
      message: `Use ${NAME_MAX_LENGTH} characters or fewer.`,
    });
  });

  protected readonly nameError = computed(() => this.fields.name().errors()[0]?.message);

  protected readonly unchanged = computed(() => this.model().name.trim() === this.#data.name);

  protected save(event: Event): void {
    event.preventDefault();
    if (this.fields.name().valid() && !this.unchanged()) {
      this.#ref.close(this.model().name.trim());
    }
  }
}
