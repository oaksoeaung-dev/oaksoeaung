import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog, MatDialogState } from '@angular/material/dialog';
import { ConfirmDialog } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { ConfirmDialogData } from '../../../../shared/models/confirm-dialog.model';
import { BREAKPOINT_QUERIES } from '../../../../shared/utils/breakpoints.utils';
import {
  CONFIRM_DIALOG,
  DIALOG_WIDTHS,
  FULL_SCREEN_DIALOG,
} from '../../../../shared/utils/dialog.utils';
import { RenameDialog } from '../../components/rename-dialog/rename-dialog';
import { ShipmentDialog } from '../../components/shipment-dialog/shipment-dialog';
import { TermsDialog } from '../../components/terms-dialog/terms-dialog';
import { RenameDialogData, Shipment, ShipmentDialogData } from '../../models/dialog.model';


@Component({
  host: { class: 'flex flex-col gap-4' },
  imports: [MatButton],
  selector: 'app-dialog-page',
  templateUrl: './dialog-page.html',
})
export class DialogPage {
  readonly #dialog = inject(MatDialog);
  readonly #breakpoints = inject(BreakpointObserver);

  protected readonly deleteResult = signal('');
  protected readonly noticeResult = signal('');
  protected readonly warehouse = signal('Singapore central');
  protected readonly termsResult = signal('');
  protected readonly shipmentResult = signal('');

  protected confirmDelete(): void {
    if (this.#busy()) {
      return;
    }
    this.#confirm({
      title: 'Delete this warehouse?',
      message:
        'Singapore central and its 4,210 stock lines will be deleted. This cannot be undone.',
      confirmLabel: 'Delete',
      dismissLabel: 'Cancel',
    }).subscribe((confirmed) =>
      this.deleteResult.set(confirmed ? 'The warehouse was deleted.' : 'Nothing was deleted.'),
    );
  }

  protected acknowledge(): void {
    if (this.#busy()) {
      return;
    }
    this.#confirm({
      title: 'Your session has ended',
      message: 'You were signed out after 30 minutes without activity. Your work was saved.',
      confirmLabel: 'Sign in again',
    }).subscribe(() => this.noticeResult.set('The notice was closed.'));
  }

  protected rename(): void {
    if (this.#busy()) {
      return;
    }
    this.#dialog
      .open<RenameDialog, RenameDialogData, string>(RenameDialog, {
        data: { name: this.warehouse() },
      })
      .afterClosed()
      .subscribe((name) => {
        if (name) {
          this.warehouse.set(name);
        }
      });
  }

  protected showTerms(): void {
    if (this.#busy()) {
      return;
    }
    this.#dialog
      .open<TermsDialog, undefined, boolean>(TermsDialog, { width: DIALOG_WIDTHS.wide })
      .afterClosed()
      .subscribe((accepted) =>
        this.termsResult.set(accepted ? 'The terms were accepted.' : 'The terms were declined.'),
      );
  }

  protected createShipment(): void {
    if (this.#busy()) {
      return;
    }
    const fullScreen = !this.#breakpoints.isMatched(BREAKPOINT_QUERIES.medium);
    this.#dialog
      .open<ShipmentDialog, ShipmentDialogData, Shipment>(ShipmentDialog, {
        ...(fullScreen ? FULL_SCREEN_DIALOG : { width: DIALOG_WIDTHS.wide }),
        data: { fullScreen },
        ariaLabel: 'New shipment',
        disableClose: true,
      })
      .afterClosed()
      .subscribe((shipment) =>
        this.shipmentResult.set(
          shipment
            ? `A shipment to ${shipment.destination} by ${shipment.carrier} was created.`
            : 'No shipment was created.',
        ),
      );
  }

  #busy(): boolean {
    return this.#dialog.openDialogs.some((dialog) => dialog.getState() === MatDialogState.OPEN);
  }

  #confirm(data: ConfirmDialogData) {
    return this.#dialog
      .open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
        ...CONFIRM_DIALOG,
        data,
      })
      .afterClosed();
  }
}
