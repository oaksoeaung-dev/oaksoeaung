import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form, FormField, required } from '@angular/forms/signals';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { MatTooltip } from '@angular/material/tooltip';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Cancel01Icon } from '@hugeicons/core-free-icons';
import { filter } from 'rxjs';
import { ConfirmDialog } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { ConfirmDialogData } from '../../../../shared/models/confirm-dialog.model';
import { CONFIRM_DIALOG } from '../../../../shared/utils/dialog.utils';
import { Shipment, ShipmentDialogData } from '../../models/dialog.model';

const EMPTY_SHIPMENT: Shipment = { destination: '', carrier: 'road', notify: true };

const DISCARD: ConfirmDialogData = {
  title: 'Discard this shipment?',
  message: 'What you have entered will be lost.',
  confirmLabel: 'Discard',
  dismissLabel: 'Keep editing',
};

@Component({
  imports: [
    FormField,
    HugeiconsIconComponent,
    LabeledField,
    MatButton,
    MatCheckbox,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatError,
    MatFormField,
    MatIconButton,
    MatInput,
    MatRadioButton,
    MatRadioGroup,
    MatTooltip,
  ],
  selector: 'app-shipment-dialog',
  templateUrl: './shipment-dialog.html',
})
export class ShipmentDialog {
  readonly #ref = inject<MatDialogRef<ShipmentDialog, Shipment>>(MatDialogRef);
  readonly #dialog = inject(MatDialog);

  protected readonly data = inject<ShipmentDialogData>(MAT_DIALOG_DATA);
  protected readonly closeIcon = Cancel01Icon;

  protected readonly model = signal<Shipment>({ ...EMPTY_SHIPMENT });

  protected readonly fields = form(this.model, (path) => {
    required(path.destination, { message: 'Enter where the shipment is going.' });
  });

  protected readonly destinationError = computed(() => {
    const destination = this.fields.destination();
    return destination.touched() ? destination.errors()[0]?.message : undefined;
  });

  readonly #changed = computed(() => {
    const shipment = this.model();
    return (
      shipment.destination !== EMPTY_SHIPMENT.destination ||
      shipment.carrier !== EMPTY_SHIPMENT.carrier ||
      shipment.notify !== EMPTY_SHIPMENT.notify
    );
  });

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
    if (!this.#changed()) {
      this.#ref.close();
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
          this.#ref.close();
        }
      });
  }

  protected save(event: Event): void {
    event.preventDefault();
    if (this.fields.destination().valid()) {
      const shipment = this.model();
      this.#ref.close({ ...shipment, destination: shipment.destination.trim() });
    }
  }
}
