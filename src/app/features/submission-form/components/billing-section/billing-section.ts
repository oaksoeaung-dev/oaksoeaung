import { Component, computed, inject } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatError, MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { LabeledField } from '../../../../shared/components/labeled-field/labeled-field';
import { Select } from '../../../../shared/components/select/select';
import { ChargeKey } from '../../models/submission-form-editor.model';
import { SubmissionFormEditorStore } from '../../store/submission-form-editor-store';
import { lookupActions } from '../../utils/lookup-actions.utils';
import {
  ADDITIONAL_CHARGES,
  ORDER_WITH_INVOICE,
  toOptions,
} from '../../utils/submission-form-editor.utils';

@Component({
  host: { class: 'flex max-w-200 flex-col gap-4' },
  imports: [FormField, LabeledField, MatCheckbox, MatError, MatFormField, MatInput, Select],
  selector: 'app-billing-section',
  templateUrl: './billing-section.html',
})
export class BillingSection {
  protected readonly store = inject(SubmissionFormEditorStore);
  protected readonly billing = this.store.form.billingConfiguration;
  protected readonly charges = ADDITIONAL_CHARGES;
  protected readonly invoiceActions = lookupActions('New invoice configuration');
  protected readonly paymentActions = lookupActions('New payment configuration');

  protected readonly withInvoice = computed(
    () => this.billing.billingMode().value() === ORDER_WITH_INVOICE,
  );
  protected readonly emptyMessage = computed(() =>
    this.store.contextLoading() ? 'Loading' : 'No results found',
  );
  protected readonly billingModes = computed(() => this.#options('billingModes'));
  protected readonly taxOptions = computed(() => this.#options('taxOptions'));
  protected readonly rateTypes = computed(() => this.#options('rateTypes'));
  protected readonly invoiceConfigurations = computed(
    () => this.store.context()?.lookups.invoiceConfigurations ?? [],
  );
  protected readonly paymentConfigurations = computed(
    () => this.store.context()?.lookups.paymentConfigurations ?? [],
  );

  protected onChargeToggle(key: ChargeKey): void {
    if (!this.billing[key].enabled().value()) {
      this.billing[key].amount().value.set(null);
    }
  }

  #options(key: 'billingModes' | 'taxOptions' | 'rateTypes') {
    return toOptions(this.store.context()?.metadata[key] ?? []);
  }
}
